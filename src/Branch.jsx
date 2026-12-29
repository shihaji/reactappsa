
export const Branch=(props)=>{

    let {id,name,fees}=props.data

    return (

        <>
        <p >{id}--{name}--{fees}</p>
        </>
    )

}