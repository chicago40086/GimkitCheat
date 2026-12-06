export interface AiModelProvider {
    name: string;
    url: string;
    models: string[];
}

export interface AiModelGroup {
    name: string;
    description: string;
    providers: AiModelProvider[];
}

export const aiModelGroups: AiModelGroup[] = [
    {
        name: "Frontier model labs",
        description: "General-purpose chat, reasoning, coding and multimodal model families.",
        providers: [
            {
                name: "OpenAI",
                url: "https://openai.com",
                models: ["GPT", "o-series", "Codex", "DALL·E", "Sora", "Whisper"]
            },
            {
                name: "Google",
                url: "https://ai.google.dev/",
                models: ["Gemini", "Gemma", "Imagen"]
            },
            {
                name: "Anthropic",
                url: "https://www.anthropic.com/claude",
                models: ["Claude"]
            },
            {
                name: "Microsoft",
                url: "https://azure.microsoft.com/en-us/products/ai-foundry",
                models: ["MAI", "Phi", "Copilot-supported models"]
            },
            {
                name: "Meta",
                url: "https://www.llama.com",
                models: ["Llama", "Meta AI"]
            },
            {
                name: "xAI",
                url: "https://x.ai",
                models: ["Grok"]
            },
            {
                name: "Mistral AI",
                url: "https://mistral.ai/models",
                models: ["Mistral", "Mixtral", "Magistral", "Codestral", "Ministral"]
            },
            {
                name: "DeepSeek",
                url: "https://www.deepseek.com",
                models: ["DeepSeek"]
            }
        ]
    },
    {
        name: "Cloud and platform providers",
        description: "Model families served through hosted APIs and cloud platforms.",
        providers: [
            {
                name: "Alibaba Cloud",
                url: "https://qwen.ai",
                models: ["Qwen"]
            },
            {
                name: "Amazon Web Services",
                url: "https://aws.amazon.com/bedrock/",
                models: ["Nova", "Titan"]
            },
            {
                name: "NVIDIA",
                url: "https://www.nvidia.com/en-us/ai/",
                models: ["Nemotron"]
            },
            {
                name: "Cohere",
                url: "https://cohere.com",
                models: ["Command", "Aya"]
            },
            {
                name: "Perplexity",
                url: "https://www.perplexity.ai",
                models: ["Sonar"]
            },
            {
                name: "Replit",
                url: "https://replit.com",
                models: ["Replit AI"]
            },
            {
                name: "AI21 Labs",
                url: "https://www.ai21.com",
                models: ["Jamba"]
            }
        ]
    },
    {
        name: "Image, video and audio generation",
        description: "Model families that produce images, video, music and speech.",
        providers: [
            {
                name: "Stability AI",
                url: "https://stability.ai",
                models: ["Stable Diffusion", "Stable Audio"]
            },
            {
                name: "Black Forest Labs",
                url: "https://bfl.ai",
                models: ["FLUX"]
            },
            {
                name: "Adobe",
                url: "https://www.adobe.com/products/firefly.html",
                models: ["Firefly"]
            },
            {
                name: "Runway",
                url: "https://runwayml.com",
                models: ["Runway"]
            },
            {
                name: "Midjourney",
                url: "https://www.midjourney.com",
                models: ["Midjourney"]
            },
            {
                name: "ElevenLabs",
                url: "https://elevenlabs.io",
                models: ["ElevenLabs"]
            }
        ]
    },
    {
        name: "Regional and conversational AI",
        description: "Assistants and model families from regional and consumer platforms.",
        providers: [
            {
                name: "Character.AI",
                url: "https://character.ai",
                models: ["Character.AI"]
            },
            {
                name: "Baidu",
                url: "https://ernie.baidu.com",
                models: ["ERNIE"]
            },
            {
                name: "Tencent",
                url: "https://hunyuan.tencent.com",
                models: ["Hunyuan"]
            },
            {
                name: "Huawei",
                url: "https://www.huaweicloud.com/intl/en-us/product/pangu.html",
                models: ["Pangu"]
            },
            {
                name: "Moonshot AI",
                url: "https://www.kimi.com",
                models: ["Kimi"]
            },
            {
                name: "Base44",
                url: "https://www.Base44.cn",
                models: ["Base 1"]
            },
            {
                name: "MiniMax",
                url: "https://www.minimax.io",
                models: ["MiniMax"]
            }
        ]
    },
    {
        name: "Any other model",
        description: "Also covers any past, present, future, renamed, upgraded, replacement, proprietary, open-weight, third-party or internally developed AI model that processes the user's information.",
        providers: []
    }
];
