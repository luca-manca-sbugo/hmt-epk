import { Bio } from '../bio/bio.tsx';
import { Contacts } from '../contacts/contacts.tsx';
import { Discography } from '../discography/discography.tsx';
import { Gigs } from '../gigs/gigs.tsx';
import { Header } from '../header/header.tsx';
import { Media } from '../media/media.tsx';
import { Player } from '../player/player.tsx';
import { Social } from '../social/social.tsx';
import './container.css';

function Container() {
    
    return (
        <div id='container-bg'>
            <div>
                <Header />
                <div id='container'>
                    <Bio />
                    <Player />
                    <Media />
                    <Discography />
                    <Social />
                    <Contacts />
                </div>
            </div>


        </div>
    )
}

export { Container };