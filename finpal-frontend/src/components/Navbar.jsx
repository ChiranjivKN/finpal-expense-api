function Navbar({ onLogout }){
    return (
        <nav className = "navbar">
            <div className = "navbar-brand">
                <h1>FinPal</h1>
            <p>Your personal finance manager</p>
            </div>

            <button
                type="button"
                className="logout-button"
                onClick={onLogout}
            >
                Logout
            </button>       
        </nav>
    );
}

export default Navbar;