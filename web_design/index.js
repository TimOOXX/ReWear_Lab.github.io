// 載入首頁的最新商品資料
const GoodsInformation = getProductInformation();

// 方法
function getProductInformation()
{
    let goodsArray = new Array(12);

    for(let i = 0;i<12;i++)
    {
        goodsArray[i] = new Array(4);
    }

    for(let i = 0;i<12;i++)
    {
        goodsArray[i][0] = "商品" + i + "照片路徑";
        goodsArray[i][1] = "商品" + i + "照片描述";
        goodsArray[i][2] = "商品" + i + "名稱";
        goodsArray[i][3] = "商品" + i + "價格";
    }

    return goodsArray;
}

// 首頁的最新商品
// 自發想到透過js完成排版，後透過AI輔助完成，由學生親手撰寫程式
function showProductInformation()
{
    const opNewgoods = document.getElementById("showNews");
    let showHTML = "";

    for(let i = 0;i<12;i++)
    {
        showHTML += '<div class="product_information">' +
        '<a href=""><img src="' + GoodsInformation[i][0] + '" alt="' + GoodsInformation[i][1] + '"></a>' +
        '<p>' + GoodsInformation[i][2] + '</p>' +
        '<p>$' + GoodsInformation[i][3] + '</p>' +
        '</div>'
    }

    opNewgoods.innerHTML = showHTML;
}