function Nav() {
    return (
        <div>
            Enter
        </div>
    );
}


export const getServerSideProps = async (ctx) => {


    return {
        props:{
            data:null
        }
    }
}

export default Nav;
    
