
// import Image from "next/image";
// import Link from "next/link";

// export default async function RecipeDetail({ params }) {
//   const { id } = await params;

//   // Fetch recipe data
//   const res = await fetch(`https://dummyjson.com/recipes/${id}`, { cache: "no-store" });
//   if (!res.ok) {
//     console.error("API Error:", res.status);
//     return <h2 style={{ textAlign: "center" }}>Recipe not found</h2>;
//   }
//   const recipe = await res.json();

//   return (
//     <div 
//       style={{ 
//         fontFamily: "Poppins, sans-serif", 
//         color: "#333", 
//         lineHeight: "1.6",
//         width: "100vw", // full browser width
//       }}
//     >
//       {/* Image Container - Full Width */}
//       <div 
//         style={{ 
//           position: "relative", 
//           width: "100%", 
//           height: "450px", // image height slightly bigger
//         }}
//       >
//         <Image
//           src={recipe.image}
//           alt={recipe.name}
//           fill
//          style={{ objectFit: "cover" }}
       
//         />
//       </div>

//       {/* Content Container - Full Width */}
//       <div style={{ 
//         width: "100%", 
//         padding: "30px 20px", // left-right padding for small margin
//         boxSizing: "border-box",
//         textAlign: "left"
//       }}>
//         {/* Recipe Title */}
//         <h1
//           style={{
//             marginTop: 0,
//             fontSize: "2rem",
//             fontWeight: "700",
//             color: "#222",
//           }}
//         >
//           {recipe.name}
//         </h1>

//         {/* Ingredients Section */}
//         {recipe.ingredients?.length > 0 && (
//           <div style={{ marginTop: "30px" }}>
//             <h2
//               style={{
//                 fontSize: "1.5rem",
//                 color: "#808080",
//                 // borderBottom: "2px solid #ddd",
//                 paddingBottom: "5px",
//               }}
//             >
//               Ingredients
//             </h2>
//             <ul
//               style={{
//                 marginTop: "10px",
//                 paddingLeft: "25px",
//                 listStyleType: "disc",
//               }}
//             >
//               {recipe.ingredients.map((item, index) => (
//                 <li key={index} style={{ marginBottom: "6px" }}>
//                   {item}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}

//         {/* Instructions Section */}
//         {recipe.instructions?.length > 0 && (
//           <div style={{ marginTop: "30px" }}>
//             <h2
//               style={{
//                 fontSize: "1.5rem",
//                 color: "#808080",
//                 // borderBottom: "2px solid #ddd",
//                 paddingBottom: "5px",
//               }}
//             >
//               Instructions
//             </h2>
//             <ul
//               style={{
//                 marginTop: "10px",
//                 paddingLeft: "25px",
//                 listStyleType: "disc",
//               }}
//             >
//               {recipe.instructions.map((step, index) => (
//                 <li key={index} style={{ marginBottom: "6px" }}>
//                   {step}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}

//         {/* Back Button */}
//         <div style={{ textAlign: "center", marginTop: "40px" }}>
//           <Link
//             href="/"
//             style={{
//               display: "inline-block",
//               backgroundColor: "green",
//               color: "white",
//               padding: "10px 20px",
//               borderRadius: "5px",
//               textDecoration: "none",
//               fontWeight: "500",
//             }}
//           >
//             ⬅ Go Back
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }
// import Image from "next/image";
// import Link from "next/link";

// export default async function RecipeDetail({ params }) {
//   const { id } = await params;

//   // Fetch recipe data
//   const res = await fetch(`https://dummyjson.com/recipes/${id}`, { cache: "no-store" });
//   if (!res.ok) {
//     console.error("API Error:", res.status);
//     return <h2 style={{ textAlign: "center" }}>Recipe not found</h2>;
//   }
//   const recipe = await res.json();

//   return (
//     <div
//       style={{
//         fontFamily: "Poppins, sans-serif",
//         color: "#333",
//         lineHeight: "1.6",
//         width: "100vw", // full browser width
//       }}
//     >
//       {/* Image Container - Full Width */}
//       <div
//         style={{
//           position: "relative",
//           width: "100%",
//           height: "450px", // image height slightly bigger
//         }}
//       >
//         <Image
//           src={recipe.image}
//           alt={recipe.name}
//           fill
//           style={{ objectFit: "cover" }}
//         />
//       </div>

//       {/* Go Back Button - Below Image, Right Corner */}
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "flex-end",
//           paddingRight: "20px",
//           marginTop: "10px", // space below image
//         }}
//       >
//         <Link
//           href="/"
//           style={{
//             backgroundColor: "green",
//             color: "white",
//             padding: "10px 20px",
//             borderRadius: "5px",
//             textDecoration: "none",
//             fontWeight: "500",
//             boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
//           }}
//         >
//           ⬅ Go Back
//         </Link>
//       </div>

//       {/* Content Container */}
//       <div
//         style={{
//           width: "100%",
//           padding: "30px 20px",
//           boxSizing: "border-box",
//           textAlign: "left",
//         }}
//       >
//         {/* Recipe Title */}
//         <h1
//           style={{
//             marginTop: 0,
//             fontSize: "2rem",
//             fontWeight: "700",
//             color: "#222",
//           }}
//         >
//           {recipe.name}
//         </h1>

//         {/* Ingredients Section */}
//         {recipe.ingredients?.length > 0 && (
//           <div style={{ marginTop: "30px" }}>
//             <h2
//               style={{
//                 fontSize: "1.5rem",
//                 color: "#808080",
//                 paddingBottom: "5px",
//               }}
//             >
//               Ingredients
//             </h2>
//             <ul
//               style={{
//                 marginTop: "10px",
//                 paddingLeft: "25px",
//                 listStyleType: "disc",
//               }}
//             >
//               {recipe.ingredients.map((item, index) => (
//                 <li key={index} style={{ marginBottom: "6px" }}>
//                   {item}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}

//         {/* Instructions Section */}
//         {recipe.instructions?.length > 0 && (
//           <div style={{ marginTop: "30px" }}>
//             <h2
//               style={{
//                 fontSize: "1.5rem",
//                 color: "#808080",
//                 paddingBottom: "5px",
//               }}
//             >
//               Instructions
//             </h2>
//             <ul
//               style={{
//                 marginTop: "10px",
//                 paddingLeft: "25px",
//                 listStyleType: "disc",
//               }}
//             >
//               {recipe.instructions.map((step, index) => (
//                 <li key={index} style={{ marginBottom: "6px" }}>
//                   {step}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

 

 import Image from "next/image";
import Link from "next/link";

export default async function RecipeDetail({ params }) {
  const { id } = await params;

  // Fetch recipe data
  const res = await fetch(`https://dummyjson.com/recipes/${id}`, { cache: "no-store" });
  if (!res.ok) {
    console.error("API Error:", res.status);
    return <h2 style={{ textAlign: "center" }}>Recipe not found</h2>;
  }
  const recipe = await res.json();

  return (
    <div
      style={{
        fontFamily: "Poppins, sans-serif",
        color: "#333",
        lineHeight: "1.6",
        width: "100vw",
      }}
    >
      {/* Image Container */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "450px",
        }}
      >
        <Image
          src={recipe.image}
          alt={recipe.name}
          fill
          style={{ objectFit: "cover" }}
        />
      </div>

      {/* Title + Go Back Button on Same Line */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between", // title left, button right
          alignItems: "center",
          padding: "20px 30px",
          boxSizing: "border-box",
          width: "100%",
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: "2rem",
            fontWeight: "700",
            color: "#222",
          }}
        >
          {recipe.name}
        </h1>

        <Link
          href="/"
          style={{
            backgroundColor: "green",
            color: "white",
            padding: "10px 20px",
            borderRadius: "5px",
            textDecoration: "none",
            fontWeight: "500",
            boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
          }}
        >
          ⬅ Go Back
        </Link>
      </div>

      {/* Content */}
      <div
        style={{
          width: "100%",
          padding: "0 30px 30px",
          boxSizing: "border-box",
          textAlign: "left",
        }}
      >
        {/* Ingredients Section */}
        {recipe.ingredients?.length > 0 && (
          <div style={{ marginTop: "20px" }}>
            <h2
              style={{
                fontSize: "1.5rem",
                color: "#808080",
                paddingBottom: "5px",
              }}
            >
              Ingredients
            </h2>
            <ul
              style={{
                marginTop: "10px",
                paddingLeft: "25px",
                listStyleType: "disc",
              }}
            >
              {recipe.ingredients.map((item, index) => (
                <li key={index} style={{ marginBottom: "6px" }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Instructions Section */}
        {recipe.instructions?.length > 0 && (
          <div style={{ marginTop: "30px" }}>
            <h2
              style={{
                fontSize: "1.5rem",
                color: "#808080",
                paddingBottom: "5px",
              }}
            >
              Instructions
            </h2>
            <ul
              style={{
                marginTop: "10px",
                paddingLeft: "25px",
                listStyleType: "disc",
              }}
            >
              {recipe.instructions.map((step, index) => (
                <li key={index} style={{ marginBottom: "6px" }}>
                  {step}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
