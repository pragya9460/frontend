export const Inline = () => {
    const heading = {
        fontSize: '72px',
        color: 'red'
    }
    return (
        <div>   
            <h1 style = {heading}>Inline</h1>
            
            {/* This still works */}
            {/* <h1 className='error'>Error</h1> */}

            {/* This will give an error */}
            {/* <h1 className={styles.success}>Success</h1> */}
        </div>
    );
}