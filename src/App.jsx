import { useDispatch, useSelector } from "react-redux"
import { addItem } from "./inventorySlice"
import { useState } from "react"

export default function App() {
  const [barang, setBarang] = useState('')
  const [kuantitas, setKuantitas] = useState('')
  const inventory = useSelector(state => state.inventory)
  const dispatch = useDispatch()

  function handleAdd() {
    if (barang && kuantitas && !isNaN(kuantitas)) {
      dispatch(addItem({namaBarang: barang, kuantitas: parseInt(kuantitas)}))
      setBarang('')
      setKuantitas('')
    } else if (isNaN(kuantitas)) {
      alert('Kuantitas harus berisi angka')
    } else {
      alert('Kolom tidak boleh kosong')
    }
  }

  return (
    <>
      <span>
        <input value={barang} type="text" placeholder="Nama Barang" onChange={(e) => setBarang(e.target.value)} />
        <input value={kuantitas} type="text" placeholder="Qty." onChange={(e) => setKuantitas(e.target.value)} />
        <button onClick={handleAdd}>Tambah Inventaris</button>
      </span>
      <table>
        <thead>
          <tr>
            <td>Nomor</td>
            <td>Barang</td>
            <td>Kuantitas</td>
          </tr>
        </thead>
        <tbody>
          {inventory.map((invent, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{invent.namaBarang}</td>
              <td>{invent.kuantitas}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
