import { Link } from "react-router-dom";

export default function HomePage(params) {
    return (
        <>
            <h2>
                <Link to={`/about/`}>о нас</Link>
            </h2>
            <h1>Главная страница</h1>
        </>
    );
}
