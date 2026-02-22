const products = [
    // مقاسات + قطعة + علبة
    {
        name: "سرنجات الدوليه",
        image: "product/سرنجات الدوليه علب.jpeg",
        hasSizes: true,
        sellByPiece: true,
        sellByBox: true,
        sizes: [
            { label: "1 سم", piece: 2, box: 455 },
            { label: "3 سم", piece: 1.6, box: 300 },
            { label: "5 سم", piece: 2, box: 310 },
            { label: "10 سم", piece: 2.65, box: 270 },
            { label: "20 سم", piece: 6, box: 300 },
            { label: "50 سم", piece: 10, box: 380 }
        ]
    },


    // بدون مقاسات + قطعة + علبة
    {
        name: "كمامة",
        image: "product/كمامه.jpeg",
        hasSizes: false,
        sellByPiece: true,
        sellByBox: true,
        piecePrice: 1.5,
        boxPrice: 65
    },
    {
        name: "لزقة النمر",
        image: "product/لزقه النمر.jpeg",
        hasSizes: false,
        sellByPiece: true,
        sellByBox: true,
        piecePrice: 15,
        boxPrice: 690
    },
    {
        name: "آي باتش كبار",
        image: "product/آي باتش كبار.jpeg",
        hasSizes: false,
        sellByPiece: true,
        sellByBox: true,
        piecePrice: 1.5,
        boxPrice: 55
    },
    {
        name: "آي باتش اطفال",
        image: "product/آي باتش اطفال.jpeg",
        hasSizes: false,
        sellByPiece: true,
        sellByBox: true,
        piecePrice: 1.5,
        boxPrice: 55
    },
    {
        name: "لاتكس",
        image: "product/لاتكس.jpeg",
        hasSizes: false,
        sellByPiece: true,
        sellByBox: true,
        piecePrice: 2,
        boxPrice: 170
    },




    //  مقاسات + علبة فقط
    {
        name: "غيار جراحي",
        image: "product/غيار جراحي.jpeg",
        hasSizes: true,
        sellByPiece: false,
        sellByBox: true,
        sizes: [
            { label: "10*10", box: 45 },
            { label: "10*20", box: 45 },
            { label: "10*25", box: 45 },
        ]
    },
    {
        name: "غيار جراحي لاصق",
        image: "product/غيار جراحي لاصق.jpeg",
        hasSizes: true,
        sellByPiece: false,
        sellByBox: true,
        sizes: [
            { label: "6*8", box: 50 },
            { label: "10*12", box: 40 },
            { label: "10*18", box: 50 },
            { label: "10*25", box: 55 },
            { label: "10*35", box: 65 },
        ]
    },

    // مقاسات + قطعة فقط
    {
        name: "رباط ضاغط ميدي",
        image: "product/رباط ضاغط ميدي.jpeg",
        hasSizes: true,
        sellByPiece: true,
        sellByBox: false,
        sizes: [
            { label: "6 سم", piece: 9 },
            { label: "8 سم", piece: 11.5 },
            { label: "10 سم", piece: 15 },
            { label: "12 سم", piece: 20 },
            { label: "15 سم", piece: 22 }
        ]
    },
    {
        name: "حجامه ",
        image: "product/حجامه.jpeg",
        hasSizes: true,
        sellByPiece: true,
        sellByBox: false,
        sizes: [
            { label: "كبيرة", piece: 55 },
            { label: "صغيرة", piece: 45 },
        ]
    },
    {
        name: "قطن طبي",
        image: "product/قطن طبي.jpeg",
        hasSizes: true,
        sellByPiece: true,
        sellByBox: false,
        sizes: [
            { label: "50 جم", piece: 4.5 },
            { label: "100 جم", piece: 8.5 },
            { label: "500 جم", piece: 75 }
        ]
    },
    {
        name: "بلاستر طبي",
        image: "product/بلاستر طبي.jpeg",
        hasSizes: true,
        sellByPiece: true,
        sellByBox: false,
        sizes: [
            { label: "2.5 سم", piece: 17.5 },
            { label: "5 سم", piece: 33 },
            { label: "7.5 سم", piece: 48 },
            { label: "10 سم", piece: 60 }
        ]
    },
    {
        name: "قسطره تشفيط ",
        image: "product/قسطره تشفيط.jpeg",
        hasSizes: true,
        sellByPiece: true,
        sellByBox: false,
        sizes: [
            { label: "10 سم", piece: 5 },
            { label: "14 سم", piece: 5 },
            { label: "16 سم", piece: 5 },
            { label: "18 سم", piece: 5 }
        ]
    },
    {
        name: "قسطرة فولي",
        image: "product/قسطرة فولي.jpeg",
        hasSizes: true,
        sellByPiece: true,
        sellByBox: false,
        sizes: [
            { label: "14 سم", piece: 25 },
            { label: "16 سم", piece: 25 },
            { label: "18 سم", piece: 25 }
        ]
    },
    {
        name: "قسطرة سيليكون",
        image: "product/قسطرة سيليكون.jpeg",
        hasSizes: true,
        sellByPiece: true,
        sellByBox: false,
        sizes: [
            { label: "14 سم", piece: 70 },
            { label: "16 سم", piece: 70 },
            { label: "18 سم", piece: 70 }
        ]
    },
    {
        name: "شاش طبي",
        image: "product/شاش طبي.jpeg",
        hasSizes: true,
        sellByPiece: true,
        sellByBox: false,
        sizes: [
            { label: "5 سم", piece: 2 },
            { label: "7.5 سم", piece: 2 },
            { label: "10 سم", piece: 2.5 },
            { label: "15 سم", piece: 3.5 }
        ]
    },






    // بدون مقاسات + علبة فقط
    {
        name: "شرايط سكر اون كول",
        image: "product/شرايط سكر اون كول.jpeg",
        hasSizes: false,
        sellByPiece: false,
        sellByBox: true,
        boxPrice: 125
    },
    {
        name: "شرايط سكر ماتش ",
        image: "product/شرايط سكر ماتش.jpeg",
        hasSizes: false,
        sellByPiece: false,
        sellByBox: true,
        boxPrice: 315
    },
    {
        name: "شرايط سكر كير سينس",
        image: "product/شرايط سكر كير سينس.jpeg",
        hasSizes: false,
        sellByPiece: false,
        sellByBox: true,
        boxPrice: 190
    },
    {
        name: "شرايط سكر فاين تيست  نص",
        image: "product/شرايط سكر فاين تيست  نص.jpeg",
        hasSizes: false,
        sellByPiece: false,
        sellByBox: true,
        boxPrice: 210
    },
    {
        name: "شرايط سكر جلوكو دكتور سوبر سينسور نص ",
        image: "product/شرايط سكر جلوكو دكتور سوبر سينسور نص.jpeg",
        hasSizes: false,
        sellByPiece: false,
        sellByBox: true,
        boxPrice: 140
    },
    {
        name: "شرايط سكر جلوكو دكتور اوتو نص",
        image: "product/شرايط سكر جلوكو دكتور اوتو نص.jpeg",
        hasSizes: false,
        sellByPiece: false,
        sellByBox: true,
        boxPrice: 150
    },
    {
        name: "شرايط سكر بري تشيك",
        image: "product/شرايط سكر بري تشيك.jpeg",
        hasSizes: false,
        sellByPiece: false,
        sellByBox: true,
        boxPrice: 350
    },
    {
        name: "شرايط سكر اليمينت",
        image: "product/شرايط سكر اليمينت.jpeg",
        hasSizes: false,
        sellByPiece: false,
        sellByBox: true,
        boxPrice: 165
    },
    {
        name: "شرايط سكر اكوا تشيك اكتف",
        image: "product/شرايط سكر اكوا تشيك اكتف.jpeg",
        hasSizes: false,
        sellByPiece: false,
        sellByBox: true,
        boxPrice: 450
    },
    {
        name: "شرايط سكر اكوا تشيك انستانت",
        image: "product/شرايط سكر اكوا تشيك انستانت.jpeg",
        hasSizes: false,
        sellByPiece: false,
        sellByBox: true,
        boxPrice: 490
    },
    {
        name: "شرايط سكر اكوا تشيك بيرفورم",
        image: "product/شرايط سكر اكوا تشيك بيرفورم.jpeg",
        hasSizes: false,
        sellByPiece: false,
        sellByBox: true,
        boxPrice: 240
    },
    {
        name: "شرايط سكر الترا تشيك نص",
        image: "product/شرايط سكر جلوكو دكتور سوبر سينسور نص.jpeg",
        hasSizes: false,
        sellByPiece: false,
        sellByBox: true,
        boxPrice: 150
    },
    {
        name: "شرايط سكر دايركت",
        image: "product/شرايط سكر دايركت.jpeg",
        hasSizes: false,
        sellByPiece: false,
        sellByBox: true,
        boxPrice: 140
    },
    {
        name: "شكاكات",
        image: "product/شكاكات.jpeg",
        hasSizes: false,
        sellByPiece: false,
        sellByBox: true,
        boxPrice: 30
    },
    {
        name: "سنون قلم انسولين (علب)",
        image: "product/سنون قلم انسولين (علب).jpeg",
        hasSizes: false,
        sellByPiece: false,
        sellByBox: true,
        boxPrice: 250
    },
    {
        name: "بلاستر مدور",
        image: "product/بلاستر مدور.jpeg",
        hasSizes: false,
        sellByPiece: false,
        sellByBox: true,
        boxPrice: 22.5
    },
    {
        name: "بلاستر ١٠٠٠",
        image: "product/بلاستر ١٠٠٠.jpeg",
        hasSizes: false,
        sellByPiece: false,
        sellByBox: true,
        boxPrice: 265
    },
    {
        name: "صوابع",
        image: "product/صوابع.jpeg",
        hasSizes: false,
        sellByPiece: false,
        sellByBox: true,
        boxPrice: 40
    },
    {
        name: "خافض لسان",
        image: "product/خافض لسان.jpeg",
        hasSizes: false,
        sellByPiece: false,
        sellByBox: true,
        boxPrice: 30
    },
    {
        name: "سرنجات انسولين الكوري",
        image: "product/سرنجات انسولين الكوري.jpeg",
        hasSizes: false,
        sellByPiece: false,
        sellByBox: true,
        boxPrice: 47
    },



    // بدون مقاسات + قطعة فقط
    {
        name: "اختبار حمل مامي تشيك",
        image: "product/اختبار حمل مامي تشيك.jpeg",
        hasSizes: false,
        sellByPiece: true,
        sellByBox: false,
        piecePrice: 8
    },
    {
        name: "سنون قلم انسولين (قطع)",
        image: "product/سنون قلم انسولين (قطع).jpeg",
        hasSizes: false,
        sellByPiece: true,
        sellByBox: false,
        piecePrice: 2.5
    },
    {
        name: "كانيولا 26",
        image: "product/كانيولا 26.jpeg",
        hasSizes: false,
        sellByPiece: true,
        sellByBox: false,
        piecePrice: 7.5
    },
    {
        name: "كانيولا 24",
        image: "product/كانيولا 24.jpeg",
        hasSizes: false,
        sellByPiece: true,
        sellByBox: false,
        piecePrice: 7
    },
    {
        name: "كانيولا 22",
        image: "product/كانيولا 22.jpeg",
        hasSizes: false,
        sellByPiece: true,
        sellByBox: false,
        piecePrice: 6.5
    },
    {
        name: "كانيولا 20",
        image: "product/كانيولا 20.jpeg",
        hasSizes: false,
        sellByPiece: true,
        sellByBox: false,
        piecePrice: 6.5
    },
    {
        name: "كانيولا 18",
        image: "product/كانيولا 18.jpeg",
        hasSizes: false,
        sellByPiece: true,
        sellByBox: false,
        piecePrice: 6.5
    },
    {
        name: "كحول ٧٥ مللي",
        image: "product/كحول ٧٥ مللي.jpeg",
        hasSizes: false,
        sellByPiece: true,
        sellByBox: false,
        piecePrice: 12
    },
    {
        name: "كحول 1 لتر ",
        image: "product/كحول لتر.jpeg",
        hasSizes: false,
        sellByPiece: true,
        sellByBox: false,
        piecePrice: 70
    },
    {
        name: "ترمومتر مبروم",
        image: "product/ترمومتر مبروم.jpeg",
        hasSizes: false,
        sellByPiece: true,
        sellByBox: false,
        piecePrice: 46
    }, {
        name: "ترمومتر مبطط",
        image: "product/ترمومتر مبطط.jpeg",
        hasSizes: false,
        sellByPiece: true,
        sellByBox: false,
        piecePrice: 46
    },
    {
        name: "ترمومتر ديجيتال",
        image: "product/ترمومتر ديجيتال.jpeg",
        hasSizes: false,
        sellByPiece: true,
        sellByBox: false,
        piecePrice: 40
    },
    {
        name: "جهاز وريد",
        image: "product/جهاز وريد.jpeg",
        hasSizes: false,
        sellByPiece: true,
        sellByBox: false,
        piecePrice: 7.5
    },
    {
        name: "سرنجات دوا اطفال",
        image: "product/سرنجات دوا اطفال.jpeg",
        hasSizes: false,
        sellByPiece: true,
        sellByBox: false,
        piecePrice: 4.5
    },
    {
        name: "ماسك فاركولين",
        image: "product/ماسك فاركولين.jpeg",
        hasSizes: false,
        sellByPiece: true,
        sellByBox: false,
        piecePrice: 13
    },
    {
        name: "كيس جمع بول",
        image: "product/كيس جمع بول.jpeg",
        hasSizes: false,
        sellByPiece: true,
        sellByBox: false,
        piecePrice: 9
    },




];

const container = document.getElementById('productsContainer');

const goInvoiceBtn = document.getElementById("goInvoiceBtn");
let cartCount = 0;

document.addEventListener("DOMContentLoaded", function () {

    const container = document.getElementById("productsContainer");
    const searchInput = document.querySelector(".search");

    if (!searchInput || !container) {
        console.error("search input or container not found");
        return;
    }

    
    function normalizeArabic(text) {
        return text
            .toLowerCase()
            .replace(/[أإآ]/g, "ا")
            .replace(/ة/g, "ه")
            .replace(/ى/g, "ي")
            .replace(/ؤ/g, "و")
            .replace(/ئ/g, "ي")
            .replace(/[\u064B-\u065F]/g, "")
            .replace(/\s+/g, " ")
            .trim();
    }

   
    function renderProducts(list) {
        container.innerHTML = "";

        list.forEach(p => {
            let sizeSelect = '';
            let unitSelect = '';

            if (p.hasSizes) {
                sizeSelect = `
          <select class="size" onchange="updatePrice(this)">
            <option value="">اختر المقاس</option>
            ${p.sizes.map(s => `<option value='${JSON.stringify(s)}'>${s.label}</option>`).join('')}
          </select>
        `;
            }

            if (p.sellByPiece || p.sellByBox) {
                unitSelect = `
          <select class="unit" onchange="updatePrice(this)">
            <option value="">اختر الوحدة</option>
            ${p.sellByPiece ? `<option value="piece">قطعة</option>` : ''}
            ${p.sellByBox ? `<option value="box">علبة</option>` : ''}
          </select>
        `;
            }

            container.innerHTML += `
  <div class="card">
    <img src="${p.image}">
    <div class="card-body" data-product='${JSON.stringify(p)}'>
      <p>${p.name}</p>
      ${sizeSelect}
      ${unitSelect}
      <input type="number" class="qty" value="1" min="1" onchange="updatePrice(this)">
      <div class="price">السعر: -- ج</div>
      <button class="btn" onclick="addItem(this)">أضف للطلبية</button>
    </div>
  </div>
`;
        });
    }

    // أول تحميل
    renderProducts(products);

    // =============================
    // السيرش الذكي
    // =============================
    searchInput.addEventListener("input", function () {
        const value = normalizeArabic(this.value);

        const filtered = products.filter(p =>
            normalizeArabic(p.name).includes(value)
        );

        renderProducts(filtered);
    });

});


function goToInvoice() {
    document.getElementById("order").scrollIntoView({
        behavior: "smooth"
    });
}


function updatePrice(el) {
    const card = el.closest('.card-body');
    const product = JSON.parse(card.dataset.product);
    const qty = Number(card.querySelector('.qty').value);
    const unit = card.querySelector('.unit')?.value;
    const sizeVal = card.querySelector('.size')?.value;
    const priceBox = card.querySelector('.price');

    let unitPrice = 0;

    //  له مقاسات
    if (product.hasSizes) {
        if (!sizeVal || !unit) {
            priceBox.innerText = 'السعر: -- ج';
            return;
        }
        const size = JSON.parse(sizeVal);
        unitPrice = unit === 'piece' ? size.piece : size.box;
    }
    // بدون مقاسات
    else {
        if (!unit) {
            priceBox.innerText = 'السعر: -- ج';
            return;
        }
        unitPrice = unit === 'piece' ? product.piecePrice : product.boxPrice;
    }

    priceBox.innerText = `السعر: ${unitPrice * qty} ج`;
}


function addItem(btn) {
    const card = btn.closest('.card-body');
    const product = JSON.parse(card.dataset.product);

    const qty = Number(card.querySelector('.qty').value);
    const unitSelect = card.querySelector('.unit');
    const sizeSelect = card.querySelector('.size');

    const unit = unitSelect ? unitSelect.value : null;
    const sizeVal = sizeSelect ? sizeSelect.value : null;

    let unitPrice = 0;
    let sizeLabel = '';

    if (product.hasSizes) {
        if (!sizeVal || !unit) {
            alert('اختر المقاس والوحدة');
            return;
        }
        const size = JSON.parse(sizeVal);
        sizeLabel = size.label;
        unitPrice = unit === 'piece' ? size.piece : size.box;
    } else {
        if (!unit) {
            alert('اختر الوحدة');
            return;
        }
        sizeLabel = 'بدون مقاس';
        unitPrice = unit === 'piece'
            ? product.piecePrice
            : product.boxPrice;
    }

    const itemTotal = unitPrice * qty;

    const item = document.createElement('div');
    item.className = 'order-item';

    item.innerHTML = `
    <span>
      ${product.name} – ${(sizeLabel != 'بدون مقاس') ? sizeLabel : ''}
      (${unit === 'piece' ? 'قطعة' : 'علبة'}) × ${qty} 
    </span>
    <span class="item-price" data-value="${itemTotal}">
      = ${itemTotal.toFixed(2)} ج
    </span>
    <button class="remove">✖</button>
  `;

    item.querySelector('.remove').onclick = () => {
        item.remove();
        recalcTotal();
    };

    document.getElementById('orderList').appendChild(item);


    cartCount++;

    if (cartCount > 0) {
        goInvoiceBtn.style.display = "block";
    }

    recalcTotal();
}


function recalcTotal() {
    let sum = 0;

    document.querySelectorAll('.order-item .item-price')
        .forEach(p => {
            sum += Number(p.dataset.value);
        });

    document.getElementById('total').innerText =
        `الإجمالي: ${sum.toFixed(2)} ج`;
}



function handlePaymentChange() {
  const method = document.getElementById("paymentMethod").value;
  const box = document.getElementById("vodafoneBox");

  box.style.display = method === "فودافون كاش" ? "block" : "none";
}

const orderForm = document.getElementById('orderForm');
const orderList = document.getElementById('orderList');

orderForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const items = [...document.querySelectorAll('.order-item')]
  .map(i => {
    const text = i.querySelector('span:first-child').innerText;
    const price = i.querySelector('.item-price').innerText;
    return `${text}  ${price}`;
  })
  .join("\n");

    if (!items) {
        alert('لازم تضيف منتجات الأول');
        return;
    }


    const paymentMethod = document.getElementById('paymentMethod').value;

if (!paymentMethod) {
  alert('اختار طريقة الدفع');
  return;
}

let vodafoneStatus = "نقدي عند الاستلام";

if (paymentMethod === "فودافون كاش") {
  const confirmed = document.getElementById('vodafoneConfirm').checked;

  if (!confirmed) {
    alert('لازم تأكد إنك حولت المبلغ على فودافون كاش');
    return;
  }

  vodafoneStatus = "تم التحويل";
}

    const data = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        store: document.getElementById('store').value,
        paymentMethod: document.getElementById('paymentMethod').value,
        vodafoneStatus: vodafoneStatus,
        items: items,
        total: document.getElementById('total').innerText
    };


    
    emailjs.send(
        "service_pk6nbix",
        "template_m6qvadg",
        data
    ).then(() => {

        alert('تم إرسال الطلبية بنجاح , سيتم التواصل معاك في اقرب وقت');
        printOrder();

        document.querySelectorAll('.order-item').forEach(i => i.remove());
        recalcTotal();
        orderForm.reset();

    })
});




function printOrder() {
    const orderList = document.getElementById('orderList');
    const totalDiv = document.getElementById('total');
    const orderFormInputs = document.querySelectorAll('.order form input');

    // بيانات العميل
    let customerInfoRows = '';
    orderFormInputs.forEach(input => {
        if (input.value) {
            customerInfoRows += `
      <tr>
        <td>${input.placeholder}</td>
        <td>${input.value}</td>
      </tr>`;
        }
    });

    // الطلبية
    let itemsRows = '';
    orderList.querySelectorAll('.order-item').forEach(item => {
        const text = item.querySelector('span:first-child').innerText;
        const price = item.querySelector('.item-price').innerText;
        itemsRows += `
    <tr>
      <td>${text}</td>
      <td>${price}</td>
    </tr>`;
    });

    const printContent = `
  <html>
  <head>
    <title>فاتورة الطلبية</title>
    <style>
      body { font-family: Cairo, sans-serif; padding: 20px; }
      table { border-collapse: collapse; width: 100%; margin-bottom: 20px; }
      th, td { border: 1px solid #333; padding: 8px; text-align: left; }
      th { background: #0d6efd; color: #fff; }
      h2 { text-align: center; margin-bottom: 20px; }
    </style>
  </head>
  <body>
    <h2>شركة الأجهزة الطبية الحديثة</h2>
    <table>
      <thead>
        <tr><th colspan="2">بيانات العميل</th></tr>
      </thead>
      <tbody>
        ${customerInfoRows}
      </tbody>
    </table>

    <table>
      <thead>
        <tr>
          <th>المنتج</th>
          <th>السعر</th>
        </tr>
      </thead>
      <tbody>
        ${itemsRows}
      </tbody>
    </table>

    <h3>${totalDiv.innerText}</h3>
  </body>
  </html>
  `;

    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
}



