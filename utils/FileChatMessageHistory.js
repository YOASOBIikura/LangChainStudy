import fs from "fs/promises";
import path from "path";
import { BaseListChatMessageHistory } from "@langchain/core/chat_history";
import { HumanMessage, AIMessage } from "@langchain/core/messages";

export class FileChatMessageHistory extends BaseListChatMessageHistory {
    constructor(filepath) {
        super();
        this.filepath = filepath; // 存储的文件路径
        this._q = Promise.resolve(); // 串行队列的初始状态
    }

    _enqueue(fn) {
        const run = () => fn();
        const p = this._q.then(run, run);
        this._q = p;
        return p;
    }

    async _ensureDir(){
        fs.mkdir(path.dirname(this.filepath), {recursive:true});
    }

    async _atomicWrite(text) {
        await this._ensureDir();
        const tmp = this.filepath + `.tmp-${Date.now()}-${Math.random().toString(36).slice(2)}`;
        await fs.writeFile(tmp, text, "utf8");
        await fs.rename(tmp, this.filepath);
    }

    async _readRaw(){
        try {
            const txt = await fs.readFile(this.filepath, "utf8");
            const arr = JSON.parse(txt);
            return Array.isArray(arr) ? arr : [];
        } catch (e) {
            if(e && e.code === "ENOENT") return [];
            if(e instanceof SyntaxError) {
                console.warn(`历史文件损坏，已忽略: ${this.filepath}`);
                return [];
            }
            throw e; // 其他错误继续抛出
        }
    }

    async _saveMessage(messages) {
        const raw = messages.map((m) => ({
            type: m.getType(),
            content: m.content
        }))
        await this._atomicWrite(JSON.stringify(raw, null, 2));
    }

    async getMessages(){
       const raw = await this._readRaw();
       return raw.map((r) => {
        r.type === "human" ? new HumanMessage(r.content) : new AIMessage(r.content)
       })
    }

    async addMessage(message) {
        return this._enqueue(async () => {
            const msgs = await this.getMessages();
            msgs.push(message);
            await this._saveMessage(msgs);
        })
    }

    async addMessages(messages){
        return this._enqueue(async () => {
            const msgs = await this.getMessages();
            msgs.push(...messages)
            await this._saveMessage(msgs)
        })
    }

    async clear(){
        return this._enqueue(async () => {
           await this._atomicWrite([]);
        })
    }

}

