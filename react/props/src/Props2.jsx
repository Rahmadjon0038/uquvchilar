
const Props2 = (props) => {

    console.log()

    return (
        <div>
            <h1>Props 2 componenti</h1>
            <button onClick={() => props.mainclear(0)}>clear</button>

            {props.children}
        </div>
    )
}

export default Props2