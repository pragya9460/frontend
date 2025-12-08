export const NameList = () => {
    const name = ['Bruce', 'Clark', 'Diana'];

    return (
        <div>
            {
                name.map((name) => 
                    <h2 key={name}>{name}</h2>
                )
            }   
        </div>
    );
}