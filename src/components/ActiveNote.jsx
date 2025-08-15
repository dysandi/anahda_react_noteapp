// import React, { useState } from "react";
// import { NoteCard } from "./NoteCard";

// export const ActiveNote = ({ data, onDelete, onArchive }) => {
//   let activeNotes = useState([]);
//   activeNotes = data.filter((note) => note.archived === false);

//   return (
//     <div>
//       <h2>Catatan Aktif</h2>
//       {activeNotes.length < 1 ? (
//         <div className="notes-list__empty-message">
//           <h4>Tidak ada Catatan</h4>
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
//                 onArchive={() => onArchive(itemData.id)}
//               />
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// };
