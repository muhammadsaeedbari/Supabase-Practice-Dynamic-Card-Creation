"use strict";
let myURL = "https://xravhemzpomhiuvmycgq.supabase.co";
let mykey = "sb_publishable_AdvH3dmmvQOQywS97QRXUA_RY-_yGzB";
const supabaseResponse = supabase.createClient(myURL, mykey);
console.log(supabaseResponse);
async function getTodos() {
    const { data, error } = await supabaseResponse.from("TodoApp").select();
    //   .eq('items', 'buy bike')
    // .gt('price', 5000)
    var masterdiv = document.createElement("div");
    masterdiv.setAttribute("class", "masterdiv");
    for (var i = 0; i < data.length; i++) {
        var card = document.createElement("div");
        card.setAttribute("class", "card");
        var img = document.createElement("img");
        img.setAttribute("class", "image");
        var item = document.createElement("span");
        item.innerText = data[i].Items;
        item.setAttribute("class", "detail");
        var id = document.createElement("span");
        id.innerText = data[i].id;
        item.setAttribute("class", "id");
        document.body.appendChild(masterdiv);
        masterdiv.appendChild(card);
        card.appendChild(img);
        card.appendChild(id);
        card.appendChild(item);
    }
    console.log(data);
    console.log(error);
}
getTodos();
