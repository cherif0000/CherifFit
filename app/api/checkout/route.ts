import { type NextRequest, NextResponse } from "next/server"

interface CartItem {
  id: number
  name: string
  description: string
  price: number
  image: string
  quantity: number
}

interface CheckoutData {
  customer: {
    fullName: string
    citeAvion: string
    phone: string
  }
  cart: CartItem[]
  storeSettings: {
    storeName: string
    managerEmail: string
    theme: string
    accentColor: string
    currency: string
  }
}

export async function POST(request: NextRequest) {
  try {
    const data: CheckoutData = await request.json()

    // Validate data
    if (!data.customer?.fullName || !data.customer?.phone || !data.cart?.length) {
      return NextResponse.json({ error: "Données de commande invalides" }, { status: 400 })
    }

    const total = data.cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

    const formatPrice = (price: number) => {
      return new Intl.NumberFormat("fr-FR").format(price) + " FCFA"
    }

    // Format HTML email
    const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #dc2626; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background: #f9fafb; padding: 20px; }
        .customer-info { background: white; padding: 15px; border-radius: 8px; margin-bottom: 20px; }
        .items { background: white; padding: 15px; border-radius: 8px; }
        .item { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #e5e7eb; }
        .total { background: #16a34a; color: white; padding: 15px; text-align: center; font-size: 20px; border-radius: 0 0 8px 8px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎉 Nouvelle Commande - FitShop</h1>
        </div>
        <div class="content">
          <div class="customer-info">
            <h2>📋 Informations Client</h2>
            <p><strong>Nom:</strong> ${data.customer.fullName}</p>
            <p><strong>Adresse:</strong> ${data.customer.citeAvion}</p>
            <p><strong>Téléphone:</strong> ${data.customer.phone}</p>
          </div>
          <div class="items">
            <h2>🛒 Articles Commandés</h2>
            ${data.cart
              .map(
                (item) => `
              <div class="item">
                <span>${item.name} x${item.quantity}</span>
                <span>${formatPrice(item.price * item.quantity)}</span>
              </div>
            `,
              )
              .join("")}
          </div>
        </div>
        <div class="total">
          <strong>Total: ${formatPrice(total)}</strong>
        </div>
      </div>
    </body>
    </html>
    `

    // Send email via Brevo
    const brevoResponse = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        accept: "application/json",
        "api-key": process.env.BREVO_API_KEY || "",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        sender: { name: "FitShop", email: "badousadia0104@gmail.com" },
        to: [{ email: "cherifoabdeldjelil@gmail.com" }],
        subject: `Nouvelle commande - ${data.customer.fullName}`,
        htmlContent,
      }),
    })

    if (!brevoResponse.ok) {
      const errorData = await brevoResponse.text()
      console.error("Brevo error:", errorData)
      return NextResponse.json({ error: "Erreur lors de l'envoi de l'email" }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Checkout error:", error)
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}
