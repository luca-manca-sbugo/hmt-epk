import { Title } from "../shared/title/title.tsx";
import JSZip from "jszip";
import shots from "../media/shots.json";

function Assets() {

    const handleDownloadClick = async () => {
        const zip = new JSZip();
        const folder : JSZip | null = zip.folder("hold_me_tight_assets");
        if (folder) {
            folder.file("ep_cover.png", await fetch(process.env.PUBLIC_URL + '/assets/ep_cover.jpg').then(res => res.blob()));
            folder.file("NTB_artwork.png", await fetch(process.env.PUBLIC_URL + 'assets/HOLD_ME_TIGHT-3kx3k.jpg').then(res => res.blob()));
            folder.file("band_photo.png", await fetch(process.env.PUBLIC_URL + 'assets/HMT2026-TessaWiegerinck_DSF5323-web.jpg').then(res => res.blob()));
            shots.imgs.forEach((img: string, index: number) => {
                folder.file(`shot_${index + 1}.png`, fetch(img).then(res => res.blob()));
            });
        }
        const content = await zip.generateAsync({ type: "blob" });
        const url = URL.createObjectURL(content);
        const a = document.createElement("a");
        a.href = url;
        a.download = "hold_me_tight_assets.zip";
        a.click();
        URL.revokeObjectURL(url);
    };

    return <div id='assets' className="animated">
        <Title value="Assets" />
        <div id='assets-container' style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "20px", "cursor": "pointer"}}>
            <p onClick={handleDownloadClick}>Download assets</p>
        </div>
    </div>
}

export { Assets }  