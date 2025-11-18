import { Title } from "../shared/title/title.tsx";
import g from './gigs.json';
import './gigs.css';

function Gigs() {

    const gigs : Gig[] = g.gigs;

    return (
        <div id='gigs' className="animated">
            <Title value="Gigs"/>
            <ul>
                {
                    gigs.map(g => (<li>{g.date} | 
                    <b>{g.name}</b>@
                    {g.location}({g.city})</li>))
                }
            </ul>
        </div>
    )
}

interface Gig {
    date: string,
    location: string,
    city: string,
    name: string,
    additional?: string,
    url?: string
}

function Gig(){
    return (
        <div>

        </div>
    );
}

export { Gigs }