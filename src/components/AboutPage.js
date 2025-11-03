import { Link } from "react-router-dom";
export default function AboutPage(params) {
    return (
        <>
            <h2>
                <Link to={`/`}>Главная</Link>
            </h2>
            <h1>О Нас</h1>
        </>
    );
}