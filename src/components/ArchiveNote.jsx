// import React, { useState } from "react";
// import { NoteCard } from "./NoteCard";

// export const ArchiveNote = ({ data, onDelete }) => {
//   let activeNotes = useState([]);
//   activeNotes = data.filter((note) => note.archived === true);

//   return (
//     <div>
//       <h2>Arsip</h2>
//       {activeNotes.length < 1 ? (
//         <div className="notes-list__empty-message">
//           <h4>Arsip Kosong</h4>
//         </div>
//       ) : (
//         <div className="notes-list">
//           {data.map((itemData, i) => {
//             return (
//               <NoteCard
//                 id={itemData.id}
//                 key={i}
//                 title={itemData.title}
//                 createdAt={itemData.createdAt}
//                 body={itemData.body}
//                 onDelete={() => onDelete(itemData.id)}
//               />
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// };
