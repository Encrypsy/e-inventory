import { useState } from "react";

function Beranda() {
    const [angka, setAngka] = useState(0)
    return(
        <>
            <h1 className="title">{angka}</h1>
            <button onClick={() => setAngka(angka+1)}>
                +
            </button>
            <button onClick={() => setAngka(angka-1)}>
                -
            </button>
        </>
    )
}

export default Beranda;