import './header.css';
import optionsList from './header-options.json'

function Header() {
    return (
        <nav id='header'>
            {optionsList.options.map((opt: HeaderOption) =>
                <a href={opt.url}>
                    <p key="opt.value" className='header-option'>{opt.value}</p>
                </a>
            )}
        </nav>
    )
}

export { Header };

interface HeaderOption {
    value: string;
    url: string
}