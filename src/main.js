if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.body.classList.add('paused');
import('./scene.js').catch(console.warn);
const $=id=>document.getElementById(id);
function tabs(id,detail,items,flow=false){const el=$(id),out=$(detail);function select(i){[...el.querySelectorAll('button')].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));out.replaceChildren();const h=document.createElement('h3');h.textContent=items[i][0];const p=document.createElement('p');p.textContent=items[i][1];out.append(h,p);if(items[i][2]){const c=document.createElement('div');c.className='chips';for(const t of items[i][2]){const span=document.createElement('span');span.textContent=t;c.append(span)}out.append(c)}}items.forEach((item,i)=>{if(flow&&i){const line=document.createElement('i');line.className='line';el.append(line)}const b=document.createElement('button');b.type='button';b.textContent=item[0];b.onclick=()=>select(i);el.append(b)});select(0)}
tabs('approach-tabs','approach-detail', [['Observe','Understand requirements, constraints and the purpose behind the problem.'],['Explore','Research existing approaches, question assumptions and discover alternatives.'],['Navigate','Evaluate algorithms, architecture, complexity and maintainability.'],['Launch','Implement incrementally through manageable, testable stages.'],['Recalibrate','Test edge cases, investigate failures and optimize the implementation.']]);
tabs('skill-tabs','skill-detail',[['Logic core','Programming, algorithmic reasoning and application logic.',['C','C++','Python','JavaScript']],['Engine room','API development, authentication, background workflows and service integration.',['FastAPI','REST APIs','JWT','PHP — working knowledge','Node.js — basics']],['Memory vault','Relational modelling, queries and application persistence.',['MySQL','SQL','TiDB Cloud']],['Interface deck','Interactive responsive interfaces and browser storage.',['HTML5','CSS3','JavaScript','Bootstrap']],['CS foundations','Theory supporting practical engineering decisions.',['DSA','OOP','DBMS','OS','Computer Networks','COA','System design fundamentals']],['Mission control','Version control, development and deployment.',['Git','GitHub','Linux','VS Code','Render','Cloudinary']]]);
tabs('studio-tabs','studio-detail',[['Objective','Explore integration of AI services, backend components and cloud infrastructure in a complete image generation application.'],['Functionality','Registration, login, prompt enhancement, image generation, background jobs, status polling, user-specific history and cloud image storage.'],['Architecture','JavaScript client calls FastAPI REST endpoints. Background tasks coordinate prompt enhancement and image generation; MySQL-compatible TiDB stores users and jobs; Cloudinary stores image assets.'],['Engineering','JWT protects endpoints; password hashing supports authentication. FastAPI background tasks avoid blocking the initial response. Gemini, OpenAI and Pollinations provide prompt fallback; a local placeholder handles image provider failure.'],['Challenges','Resolved database schema mismatches, external API limits, authentication delays, deployment configuration and environment-variable management.']]);
tabs('arch-tabs','arch-detail',[['Client','HTML, CSS and JavaScript handle input, authentication and job status polling.'],['API','FastAPI validates requests, authenticates users and creates background jobs.'],['AI','Prompt enhancement providers and Cloudflare Workers AI FLUX.1 Schnell generate visuals.'],['Storage','TiDB Cloud stores user and job records; Cloudinary stores image assets.']],true);
tabs('card-tabs','card-detail',[['Objective','Make personalized visiting card creation accessible without professional graphic design tools.'],['Functionality','Four templates, twelve layouts, customizable text, colors, backgrounds, borders, profile images, logos, live preview and download.'],['Architecture','HTML, CSS and JavaScript form a client-side application. LocalStorage and SessionStorage maintain user information, session state and designs.'],['Engineering','Event-driven JavaScript synchronizes controls with previews. Browser storage avoids backend infrastructure; the local login is not production-grade authentication.'],['Challenges','Maintaining layout consistency, dynamic styling, browser state and resolving overflow and preview issues.']]);
const nav=[...document.querySelectorAll('nav a[href^="#"]')];function progress(){const max=document.documentElement.scrollHeight-innerHeight;$('progress').style.width=(max>0?scrollY/max*100:0)+'%';let active=nav[0];for(const a of nav){const e=document.querySelector(a.getAttribute('href'));if(e&&e.getBoundingClientRect().top<innerHeight*.35)active=a}nav.forEach(a=>{a.classList.toggle('active',a===active);if(a===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}addEventListener('scroll',progress,{passive:true});progress();
// Contact form — reliable transmission
$('contact-form').addEventListener('submit', async e => {
    e.preventDefault();

    const f = e.currentTarget;
    const b = f.querySelector('button[type=submit]');
    const status = $('form-status');

    if (b.disabled) return;

    const data = Object.fromEntries(new FormData(f));

    // Honeypot spam protection
    if (data._honey) return;
    delete data._honey;

    // Web3Forms configuration
    data.access_key = 'bad14f33-06ed-4ec8-884a-6b5b50777663';
    data.subject = 'Portfolio transmission: ' + data.category;
    data.from_name = 'Beyond the Horizon';
    data.replyto = data.email;

    // Prevent duplicate submissions
    b.disabled = true;
    status.textContent = 'Establishing communication channel…';

    // Request timeout
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);

    try {
        const response = await fetch(
            'https://api.web3forms.com/submit',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(data),
                signal: controller.signal
            }
        );

        const result = await response.json();

        if (!response.ok || result.success !== true) {
            throw new Error(
                result.message || 'Submission rejected'
            );
        }

        status.textContent =
            'Transmission accepted. Thank you for reaching out!';

        f.reset();

    } catch (error) {

        console.error('Contact transmission failed:', error);

        if (error.name === 'AbortError') {
            status.textContent =
                'Transmission timed out. Delivery could not be confirmed. Please try again or contact me directly.';
        } else if (!navigator.onLine) {
            status.textContent =
                'Connection lost. Check your internet and try again.';
        } else {
            status.textContent =
                'Signal interrupted. Your message is preserved. Please retry or contact me directly by email.';
        }

    } finally {
        clearTimeout(timeout);
        b.disabled = false;
    }
});

// Delegated feedback also covers dynamically generated skill chips and tabs.
const motionAllowed=()=>!document.body.classList.contains('paused')&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
function ripple(e){if(!motionAllowed())return;const el=e.target.closest('.btn,button,.chips span');if(!el||el.disabled)return;const r=el.getBoundingClientRect(),dot=document.createElement('span');dot.className='interaction-ripple';dot.setAttribute('aria-hidden','true');const size=Math.hypot(r.width,r.height)*2;Object.assign(dot.style,{width:size+'px',height:size+'px',left:(e.detail===0?r.width/2:e.clientX-r.left)+'px',top:(e.detail===0?r.height/2:e.clientY-r.top)+'px'});el.append(dot);dot.addEventListener('animationend',()=>dot.remove(),{once:true});setTimeout(()=>dot.remove(),800)}
document.addEventListener('click',ripple);
if('IntersectionObserver' in window){const headings=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){if(motionAllowed())e.target.classList.add('heading-arrived');headings.unobserve(e.target)}},{threshold:.3});document.querySelectorAll('main h2,footer h2').forEach(h=>headings.observe(h))}
import('./universe.js').catch(console.warn);
const clue=$('satellite-clue'),message=$('satellite-message');clue.addEventListener('click',()=>message.showModal());message.addEventListener('close',()=>{if(clue.classList.contains('in-orbit'))clue.focus()});
const demo=$('demo-phase'),copy=$('demo-copy'),preview=demo.closest('.ai-preview');const phases=[['01 / PROMPT INPUT','Luxury perfume bottle with cinematic blue lighting.'],['02 / PROMPT ENHANCEMENT','Brushed metal cap, glass reflections, dramatic blue rim lighting.'],['03 / VISUAL PREVIEW','Illustrative product composition ΓÇö generation workflow complete.']];let phase=0;setInterval(()=>{if(document.hidden||!motionAllowed()||(preview.checkVisibility&&!preview.checkVisibility())||preview.getBoundingClientRect().bottom<0||preview.getBoundingClientRect().top>innerHeight)return;phase=(phase+1)%3;demo.textContent=phases[phase][0];copy.textContent=phases[phase][1];preview.dataset.phase=phase},2600);
