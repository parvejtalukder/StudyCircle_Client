import React from 'react';
import { Link } from 'react-router';

const Header = () => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
                <Link to={"/"} className="btn btn-ghost text-xl">StudyCircle</Link>
            </div>
        </div>
    );
};

export default Header;