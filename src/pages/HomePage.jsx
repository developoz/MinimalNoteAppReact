import React, { useState } from 'react'
import { useEffect } from 'react'
import { getNotes } from '../assets/services/noteService'
import { Link } from 'react-router-dom'

export default function HomePage() {


    const [notes,setNotes] = useState([])

    const loadNotes = async () =>{
        const res = await getNotes();
        setNotes(res.data)
    }

    useEffect(()=>{
        loadNotes();
    })
  return (
    <div className="page">
        <div className="page-header">
            <h2>Notlar</h2>
            <Link className="btn btn-primary" to="/create">Yeni Not</Link>
        </div>
        <div className="card table-card">
        <table className="notes-table">
            <thead>
                <tr>
                    <th>başlık</th>
                    <th>detay</th>
                    <th>işlem</th>
                </tr>
            </thead>
            <tbody>
                {notes.map(note=>(
                    <tr key={note.id}> 
                        <td>{note.title}</td>
                        <td><Link className="table-link" to= {`/detail/${note.id}`}>Detay</Link></td>
                        <td><Link className="table-link" to= {`/edit/${note.id}`}>Güncelle</Link></td>
                    </tr>
                  

                ))}
            </tbody>
        </table>
        </div>
    </div>
  )
}
