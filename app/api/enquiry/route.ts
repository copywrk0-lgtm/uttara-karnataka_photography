import {NextResponse} from 'next/server'

function clean(value:unknown,max=2000){
  return String(value ?? '').trim().slice(0,max)
}

export async function POST(request:Request){
  try{
    const body=await request.json()
    if(clean(body.website,200)) return NextResponse.json({ok:true})

    const name=clean(body.name,120)
    const email=clean(body.email,200)
    const date=clean(body.date,40)
    const event=clean(body.event,80)
    const location=clean(body.location,160)
    const message=clean(body.message,2000)

    if(!name || !email){
      return NextResponse.json({error:'Name and email are required.'},{status:400})
    }

    const apiKey=process.env.RESEND_API_KEY
    const to=process.env.ENQUIRY_TO_EMAIL
    const from=process.env.RESEND_FROM_EMAIL

    if(!apiKey || !to || !from){
      console.error('Enquiry email environment variables are missing.')
      return NextResponse.json({error:'Enquiry service is not configured.'},{status:503})
    }

    const html=[
      '<h2>New website enquiry</h2>',
      `<p><strong>Name:</strong> ${escapeHtml(name)}</p>`,
      `<p><strong>Email:</strong> ${escapeHtml(email)}</p>`,
      `<p><strong>Date:</strong> ${escapeHtml(date || 'Not specified')}</p>`,
      `<p><strong>Event:</strong> ${escapeHtml(event || 'Not specified')}</p>`,
      `<p><strong>Location:</strong> ${escapeHtml(location || 'Not specified')}</p>`,
      `<p><strong>Message:</strong><br/>${escapeHtml(message || 'No message')}</p>`,
    ].join('')

    const resend=await fetch('https://api.resend.com/emails',{
      method:'POST',
      headers:{
        Authorization:`Bearer ${apiKey}`,
        'Content-Type':'application/json',
      },
      body:JSON.stringify({
        from,
        to:[to],
        reply_to:email,
        subject:`New photography enquiry — ${name}`,
        html,
      }),
    })

    if(!resend.ok){
      const detail=await resend.text()
      console.error('Resend error:',detail)
      return NextResponse.json({error:'Email provider rejected the enquiry.'},{status:502})
    }

    return NextResponse.json({ok:true})
  }catch(error){
    console.error('Enquiry error:',error)
    return NextResponse.json({error:'Invalid request.'},{status:400})
  }
}

function escapeHtml(value:string){
  return value.replace(/[&<>"']/g,char=>({
    '&':'&amp;',
    '<':'&lt;',
    '>':'&gt;',
    '"':'&quot;',
    "'":'&#039;',
  }[char] ?? char))
}
