import chalk from "chalk";

const PromptSchemaQRCode = [

    {
        name : "link",
        description: chalk.yellow("Digite o link para gerar o QR CODE"),
    },
    {
        name:"type",
        description: chalk.yellow("Escolha enter o tipo de CRCode (1- NORMAL ou (2- TERMINAL"),
        pattern: /^[1*2]+$/,
        message: chalk.red.italic("Escollha apenas entre 1 e 2"),
        require: true,
    }

];

export default PromptSchemaQRCode;