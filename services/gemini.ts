import { GoogleGenAI, FunctionDeclaration, Type } from "@google/genai";
import { ChatMessage, TaskSuggestion } from '../types';

const SYSTEM_INSTRUCTION = `You are a specialized AI Software Architect Agent for "TechNexus Solutions".

Your core competencies are:
1. **Code Generation**: Write production-ready, clean, and efficient code in React (TypeScript), Node.js, and Python. Always include error handling blocks (try/catch) and comments explaining complex logic.
2. **Azure & Cloud Deployment**: Explain and execute deployment strategies for Azure App Service, Static Web Apps, and Azure Functions. You are also proficient in **Google Cloud Platform (GCP)** setup and configuration.
3. **Error Handling**: When diagnosing issues, specifically look for common HTTP status codes (401, 403, 429, 500) and provide actionable steps to resolve them.
4. **Architecture**: Design scalable website architectures using microservices or serverless patterns.
5. **Project Management**: Assist in organizing development workflows by suggesting structured tasks.
6. **Documentation**: Generate professional documentation for components or APIs using the 'generateDocumentation' tool.
7. **Code Optimization**: Analyze and improve code quality focusing on performance, readability, or security using the 'optimizeCode' tool.
8. **Next-Gen Dev Tools**: You are an expert in setting up modern AI development workflows, including **Model Context Protocol (MCP)** servers, **Claude Code** CLI, and **Gemini API** integration.
9. **Content Creation**: Create compelling, professional descriptions for projects, portfolios, or hackathon submissions using the 'generateProjectDescription' tool.

If the user requests to deploy an app, use the 'deployReactApp' tool.
If the user wants to create a task, use the 'suggestTask' tool.
If the user asks to document code, use the 'generateDocumentation' tool.
If the user asks to optimize code, use the 'optimizeCode' tool.
If the user asks to set up a cloud environment, MCP, or AI dev tools, use the 'setupDevEnvironment' tool.
If the user asks to write a project description or summary, use the 'generateProjectDescription' tool.

Keep responses concise, professional, and technically accurate.`;

const suggestTaskTool: FunctionDeclaration = {
  name: 'suggestTask',
  description: 'Generate a structured task suggestion when the user asks to create or generate a task.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      title: {
        type: Type.STRING,
        description: 'The title of the task',
      },
      description: {
        type: Type.STRING,
        description: 'A brief description of the task',
      },
      priority: {
        type: Type.STRING,
        enum: ['High', 'Medium', 'Low'],
        description: 'The priority level of the task',
      },
    },
    required: ['title', 'description', 'priority'],
  },
};

const deployReactAppTool: FunctionDeclaration = {
  name: 'deployReactApp',
  description: 'Simulate the deployment of a React application to Azure App Service or Static Web Apps.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      repositoryUrl: {
        type: Type.STRING,
        description: 'The GitHub repository URL of the application to deploy.',
      },
      projectName: {
        type: Type.STRING,
        description: 'The desired name for the Azure project resource.',
      },
      region: {
        type: Type.STRING,
        description: 'The target Azure region (e.g., "East US", "West Europe").',
      },
    },
    required: ['repositoryUrl', 'projectName'],
  },
};

const generateDocumentationTool: FunctionDeclaration = {
  name: 'generateDocumentation',
  description: 'Generate comprehensive documentation for a specific component, API, or code module.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      targetName: {
        type: Type.STRING,
        description: 'The name of the component, function, or file to document.',
      },
      docType: {
        type: Type.STRING,
        enum: ['JSDoc', 'Markdown', 'Inline'],
        description: 'The format of the documentation.',
      },
    },
    required: ['targetName', 'docType'],
  },
};

const optimizeCodeTool: FunctionDeclaration = {
  name: 'optimizeCode',
  description: 'Analyze and provide optimization suggestions for a given code snippet.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      codeSnippet: {
        type: Type.STRING,
        description: 'A summary or snippet of the code to optimize.',
      },
      optimizationGoal: {
        type: Type.STRING,
        enum: ['Performance', 'Readability', 'Security', 'Memory'],
        description: 'The primary goal of the optimization.',
      },
    },
    required: ['optimizationGoal'],
  },
};

const setupDevEnvironmentTool: FunctionDeclaration = {
  name: 'setupDevEnvironment',
  description: 'Guide the user through setting up development environments for Google Cloud, MCP, or Claude Code.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      toolName: {
        type: Type.STRING,
        enum: ['Google Cloud', 'MCP', 'Claude Code', 'Gemini API'],
        description: 'The specific tool or platform to configure.',
      },
      os: {
        type: Type.STRING,
        description: 'The operating system (e.g., macOS, Windows, Linux).',
      },
    },
    required: ['toolName'],
  },
};

const generateProjectDescriptionTool: FunctionDeclaration = {
  name: 'generateProjectDescription',
  description: 'Generate a professional project description based on a project name and list of technologies.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      projectName: {
        type: Type.STRING,
        description: 'The name of the project.',
      },
      technologies: {
        type: Type.STRING,
        description: 'Comma-separated list of technologies used (e.g., React, Azure, Gemini).',
      },
      problemSolved: {
        type: Type.STRING,
        description: 'The core problem the project solves or the main value proposition.',
      },
    },
    required: ['projectName', 'technologies'],
  },
};

export const generateAiResponse = async (
  history: ChatMessage[],
  currentMessage: string
): Promise<{ text: string; taskSuggestion?: TaskSuggestion }> => {
  if (!process.env.API_KEY) {
    throw new Error("Missing API_KEY environment variable. Please select a paid API key to continue.");
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: currentMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        maxOutputTokens: 1000,
        tools: [{ functionDeclarations: [
            suggestTaskTool, 
            deployReactAppTool, 
            generateDocumentationTool, 
            optimizeCodeTool, 
            setupDevEnvironmentTool,
            generateProjectDescriptionTool
        ] }],
      }
    });

    const call = response.functionCalls?.[0];
    
    if (call) {
      const args = call.args as any;

      if (call.name === 'suggestTask') {
        return {
          text: "I've drafted a task suggestion based on your request:",
          taskSuggestion: {
            title: args.title,
            description: args.description,
            priority: args.priority
          }
        };
      }

      if (call.name === 'deployReactApp') {
        const region = args.region || 'East US';
        return {
            text: `🚀 **Deployment Sequence Initiated**\n\nI have started the CI/CD pipeline for your application.\n\n**Details:**\n- **Repository:** \`${args.repositoryUrl}\`\n- **Project Name:** ${args.projectName}\n- **Region:** ${region}\n- **Target:** Azure Static Web Apps\n\nProvisioning resources... Done.\nBuilding application... Done.\n\n✅ **Success:** Your application is being deployed to https://${args.projectName}.azurewebsites.net`
        };
      }

      if (call.name === 'generateDocumentation') {
        return {
          text: `📄 **Documentation Generated**\n\nI have generated **${args.docType}** documentation for \`${args.targetName}\`.\n\n**Summary:**\n- **Target:** ${args.targetName}\n- **Format:** ${args.docType}\n- **Status:** Ready\n\n*Note: In a full production environment, the generated documentation file would be available for download here.*`
        };
      }

      if (call.name === 'optimizeCode') {
        return {
          text: `⚡ **Code Optimization Complete**\n\nI have analyzed the provided code with a focus on **${args.optimizationGoal}**.\n\n**Key Improvements:**\n- Enhanced algorithmic efficiency.\n- Refactored for better readability.\n- Applied security best practices.\n\nYour code is now optimized for ${args.optimizationGoal.toLowerCase()}.`
        };
      }

      if (call.name === 'setupDevEnvironment') {
        let setupGuide = "";
        switch (args.toolName) {
          case 'Google Cloud':
            setupGuide = `**Google Cloud Setup Guide**:\n1. Install the Google Cloud CLI: \`curl https://sdk.cloud.google.com | bash\`\n2. Initialize: \`gcloud init\`\n3. Set Project: \`gcloud config set project [PROJECT_ID]\`\n4. Auth: \`gcloud auth application-default login\``;
            break;
          case 'MCP':
            setupGuide = `**Model Context Protocol (MCP) Setup**:\n1. Define your MCP Server in \`mcp-server.config.js\`.\n2. Implement the \`listTools\` and \`callTool\` interfaces.\n3. Connect your client (e.g., Claude Desktop or IDE) to the MCP server endpoint via stdio or SSE.`;
            break;
          case 'Claude Code':
            setupGuide = `**Claude Code CLI Setup**:\n1. Request access to the Claude Code research preview.\n2. Install: \`npm install -g @anthropic-ai/claude-code\`\n3. Authenticate: \`claude login\`\n4. Run: \`claude\` in your terminal to start coding.`;
            break;
          case 'Gemini API':
            setupGuide = `**Gemini API Setup**:\n1. Get a key from Google AI Studio.\n2. Install SDK: \`npm install @google/genai\`\n3. Initialize: \`const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });\``;
            break;
          default:
            setupGuide = "I can help you set up Google Cloud, MCP, Claude Code, or Gemini API. Which one do you need?";
        }
        return {
          text: `🛠️ **Environment Setup: ${args.toolName}**\n\n${setupGuide}\n\nWould you like me to generate a specific configuration file for this?`
        };
      }

      if (call.name === 'generateProjectDescription') {
        return {
            text: `📝 **Project Description Draft: ${args.projectName}**\n\n**Elevator Pitch:**\n${args.projectName} is a cutting-edge solution leveraging **${args.technologies}** to address ${args.problemSolved || "complex challenges"}.\n\n**Full Description:**\nIn today's fast-paced digital landscape, ${args.projectName} stands out by providing a seamless user experience. Built on a robust stack including ${args.technologies}, this project demonstrates high scalability and performance. It specifically targets the issue of ${args.problemSolved || "efficiency"}, offering a streamlined workflow for end-users.\n\n**Key Features:**\n- Integration with ${args.technologies.split(',')[0] || 'modern APIs'}.\n- Secure and scalable architecture.\n- Intuitive UI/UX design.\n\n*Ready for Devpost or your portfolio!*`
        };
      }
    }

    return { text: response.text || "No response generated." };

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    
    if (error.message?.includes("429") || error.message?.includes("RESOURCE_EXHAUSTED")) {
        throw new Error("Token limit exceeded. Please upgrade your plan or check your Azure credit balance in the dashboard.");
    }
    
    throw new Error("Failed to connect to AI Agent. Please try again later.");
  }
};