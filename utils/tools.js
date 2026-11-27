// 外部工具
export function getCurrentWeather({ location, unit = "celsius" }) {
    const weather_info = {
        location,
        temperature: "22",
        unit,
        forecast: ["晴朗", "微风"]
    };

    return JSON.stringify(weather_info);
}

export const tools = [{
    type: "function",
    function: {
        name: "getCurrentWeather",
        description: "获取指定城市当前的天气情况",
        parameters: {
            type: "object",
            properties: {
                location: {
                    type: "string",
                    description: "城市名称"
                },
                unit: {
                    type: "string",
                    enum: ["celsius", "fahrenheit"],
                    description: "温度单位"
                }
            },
            required: ["location"]
        }
    }
}];

