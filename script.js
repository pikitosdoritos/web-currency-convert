const [form] = document.forms

form.onsubmit = handleConvert

function handleConvert(e) {
    e.preventDefault()

    const inputValue = form.amount.value

    form.res.value = convert(inputValue)
}

function convert(value) {
    return value * 45
}