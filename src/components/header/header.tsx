import './header.css';
import optionsList from './header-options.json'
import { useState } from 'react';

function Header() {
    const [lang, setLang] = useState("en") 

    const handleLanguageChange = (l: string) => {
        sessionStorage.setItem("lang", l.toLowerCase());
        setLang(l)
    }
 
    return (
        <nav id='header'>
            {optionsList.options.map((opt: HeaderOption) =>
                <a href={opt.url}>
                    <p key="opt.value" className='header-option'>{opt.value}</p>
                </a>
            )}
            {/* <div>
                <select value={lang} onChange={e => handleLanguageChange(e.target.value)}>
                    <option>EN</option>
                    <option>IT</option>
                </select>
            </div> */}
        </nav>
    )
}

export { Header };

interface HeaderOption {
    value: string;
    url: string
}