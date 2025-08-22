
// export function generateMetadata({ params }) {
//   return {
//     title: `Article: ${params.title}`,
//   };
// }

function showArticlePage(props) {
    console.log(props);
    return ( 
        <>
        <div className="bg-red-500">
        <h1>Show Article</h1>
        <h2>{props.params.title}</h2>

        </div>
        
        </>
     );
}
export default showArticlePage;