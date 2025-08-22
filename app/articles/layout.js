export const metadata = {
    title: 'Articles Page',
};


function layoutarticles({children}){
    return(
        <div>
            <h1>Articles</h1>
            <div className="m-10">
                {children}
            </div>
        </div>
    );
}

export default layoutarticles;