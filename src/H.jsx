import React, { useEffect } from 'react'

const H = () => {
    useEffect(() => {
        console.log("Hello From H")
        return (() => {
            console.log("Hii H-User")
        })
    }, [])

    return (
        <div>
            <h1>Hello From H</h1>
        </div>
    )
}

export default H
