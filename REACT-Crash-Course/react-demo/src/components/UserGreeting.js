export const UserGreeting = () => {
    const isLoggedIn = false;
    return (
        <div>
            {/* Welcome {isLoggedIn ? 'Pragya' : 'Guest'}! */}
            Welcome {isLoggedIn && 'Pragya'}!
        </div>
    );
}