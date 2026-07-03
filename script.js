var total_spend = 0
function additems()
{
    var description = document.getElementById("description")
    var amount = document.getElementById("amount")
    var category = document.getElementById("category")
    var date = document.getElementById("date")
    var savebox = document.getElementById("table")
    var row = savebox.insertRow()
    var total = document.getElementById("total")
    row.insertCell().innerText = description.value
    row.insertCell().innerText = amount.value
    total_spend += Number(amount.value)
    row.insertCell().innerText = category.value
    row.insertCell().innerText = date.value
    row.insertCell(4).innerHTML = "<button onclick='deleteitems(event)'>Delete</button>"
    total.style.display = "block"
    total.textContent = "Total Expense : " + total_spend
    total = total+amount.value
    description.value = ""
    amount.value = ""
    category.value = 'Category'
    date.value=""
}

function showall()
{
    var table = document.getElementById("table")
    var rows = table.rows 
    var totalamount = 0;
    for(var i=1;i<rows.length;i++)
    {
        rows[i].style.display = ""
        totalamount += Number(rows[i].cells[1].innerText)
    }
    var total = document.getElementById("total")
    total.textContent = "Total Expense : " + totalamount
}

function fooditems()
{
    var table = document.getElementById("table")
    var rows = table.rows 
    var foodamount = 0
    for(var i=1;i<rows.length;i++)
    {
        var category = rows[i].cells[2].innerText.toLowerCase()

        if(category==="food")
        {
            rows[i].style.display = ""
            foodamount += Number(rows[i].cells[1].innerText)
        }
        else
        {
            rows[i].style.display = "none"
        }
    }
    var total = document.getElementById("total")
    total.textContent = "Total Food Expense : " + foodamount

}

function travelitems()
{
    var table = document.getElementById("table")
    var rows = table.rows 
    var travelamount = 0
    for(var i=1;i<rows.length;i++)
    {
        var category = rows[i].cells[2].innerText.toLowerCase()

        if(category==="travel")
        {
            rows[i].style.display = ""
            travelamount += Number(rows[i].cells[1].innerText)
        }
        else
        {
            rows[i].style.display = "none"
        }
    }
    var total = document.getElementById("total")
    total.textContent = "Total Travel Expense : " + travelamount
}

function utilitiesitems()
{
    var table = document.getElementById("table")
    var rows = table.rows 
    var utilityamount = 0
    for(var i=1;i<rows.length;i++)
    {
        var category = rows[i].cells[2].innerText.toLowerCase()

        if(category==="utilities")
        {
            rows[i].style.display = ""
            utilityamount += Number(rows[i].cells[1].innerText)
        }
        else
        {
            rows[i].style.display = "none"
        }
    }
    var total = document.getElementById("total")
    total.textContent = "Total Utilities Expense : " + utilityamount
}

function deleteitems(event)
{
    var rows  = event.target.parentNode.parentElement
    var total = document.getElementById("total")
    var amount = Number(rows.cells[1].innerText)
    
    total_spend -= amount
    total.textContent = "Total Expense : " + total_spend

    rows.remove()
}


