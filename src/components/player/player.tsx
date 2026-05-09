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
                        src="https://bandcamp.com/EmbeddedPlayer/track=3754950705/size=large/bgcol=333333/linkcol=ffffff/tracklist=false/artwork=small/transparent=true/" seamless><a href="https://holdmetightband.bandcamp.com/track/no-turning-back">NO TURNING BACK by Hold Me Tight</a>
                    </iframe>
                </div>
                <div></div> 
            </div>
        </div>;
}

export {Player}