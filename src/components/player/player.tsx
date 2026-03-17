import { Title } from '../shared/title/title.tsx';
import './player.css';

function Player() {
    return <div id="last-release-container" className="animated">
            <Title value="Last release" />
            <div id="last-release-container-grid">
                <div></div>
                <div>
                    <iframe title="Last release"
                        style={{border: "0", width: "100%", height: "120px"}} 
                        src="https://bandcamp.com/EmbeddedPlayer/track=3142417831/size=large/bgcol=333333/linkcol=0f91ff/tracklist=false/artwork=small/transparent=true/" seamless><a href="https://holdmetightband.bandcamp.com/track/weave">WEAVE by Hold Me Tight</a>
                    </iframe>
                </div>
                <div></div> 
            </div>
        </div>;
}

export {Player}