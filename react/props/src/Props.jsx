
const Props = (props) => {

    console.log(props)

    return (
        <div>
            <h1>Props componet {props.text}</h1>
            <h2>
                {props.maincount}
            </h2>
        </div>
    )
}

export default Props