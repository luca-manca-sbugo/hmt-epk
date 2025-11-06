import { Clickable, ClickableProps } from "../shared/clickable/clickable.tsx";
import { Title } from "../shared/title/title.tsx";

import './social.css';

function Social() {
    const logos: ClickableProps[] = [
        {
            img: process.env.PUBLIC_URL + '/assets/facebook-logo.png',
            url: 'https://www.facebook.com/holdmetightband',
            description: 'Facebook',
        },
        {
            img: process.env.PUBLIC_URL + '/assets/instagram-logo.png',
            url: 'https://www.instagram.com/hmt_hc/',
            description: 'Instagram'
        },
        {
            img: process.env.PUBLIC_URL + '/assets/bandcamp-logo.png',
            url: 'https://holdmetightband.bandcamp.com/',
            description: 'Bandcamp'
        }];

    return <div id='social' className="animated">
        <Title value="Social" />
        <div id='social-container'>
            {logos.map((logo: ClickableProps) => <Clickable {...logo}/>)}
        </div>
    </div>
}

export { Social }