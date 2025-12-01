import { IModule } from "interfaces/course";

export default function videoParser(mod: IModule) {
    const name = mod.name || "Untitled";
    if (mod.modname === "resource" && mod.contents?.length) {
        for (const file of mod.contents) {
            if (/^video/.test(file.mimetype) || /\.(mp4|mkv|mov)$/i.test(file.fileurl)) {
                return {
                    name,
                    modname: mod.modname,
                    url: file.fileurl,
                    internal: true,
                    contextid: mod.contextid
                };
            }
        }
    }

    if (["label", "page"].includes(mod.modname)) {
        const html = mod.description || mod.content || "";
        const videoSrcRegex = /<source[^>]*src=["']([^"']+)["']/gi;
        let match;
        while ((match = videoSrcRegex.exec(html))) {
            return ({
                name,
                modname: mod.modname,
                url: match[1],
                internal: match[1].includes("pluginfile.php") || match[1].includes("moodle"),
                contextid: mod.contextid
            });
        }

        const rawUrlRegex = /https?:\/\/[^\s"'<>]+?\.(mp4|mov|mkv)/gi;
        while ((match = rawUrlRegex.exec(html))) {
            return {
                name,
                modname: mod.modname,
                url: match[0],
                internal: match[0].includes("pluginfile.php") || match[0].includes("moodle"),
                contextid: mod.contextid
            };
        }
    }
}