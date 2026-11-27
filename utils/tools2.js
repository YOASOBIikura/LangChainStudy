import { tool } from "@langchain/core/tools";
import { z } from "zod";

export const weatherTool = tool(
    async (city) => {
        // 对接真实的天气API
        if(!city) return "请输入城市的名字";
        return `${city}: 晴朗，微风，28度`
    },{
        name: "weatherTool",
        description: "查询城市天气。输入：城市名（中文或英文）， 例如：北京、shanghai",
        schema: z.string()
    }
)

export const weekdayTool = tool(
    async ()=>{
        return new Date().toLocaleDateString("zh-CN", { weekday:"long" });
    },
    {
        name: "weekday",
        description: "返回今天是星期几。输入任意字符串即可。",
        schema: z.string()
    }
)

export const calculator = tool(
    ({ operation, a, b}) => {
        switch (operation) {
            case "add":
                return String(a + b);
            case "subtract":
                return String(a - b);
            case "multiply":
                return String(a * b);
            case "divide":
                if (b === 0) return "Divisor cannot be zero";
                return String(a / b);
            default:
                return "Unknown operation";
        }
    },
    {
        name: "calculator",
        description: "Perform basic arithmetic on two numbers.",
        schema: z.object({
            operation: z.enum(["add","subtract","multiply","divide"]),
            a: z.number(),
            b: z.number()
        })
    }
)
