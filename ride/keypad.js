import {esc} from '../ui.js'
// Pressing an umlaut inserts it at the caret, including on a Chinese keyboard.
// Respect a selection, maxlength, draft persistence and the live word counter.
export const lettersBar=key=>'<div class="umlautBar" role="group" aria-label="输入德语字母">'+
 [...'äöüßÄÖÜ'].map(ch=>'<button type="button" data-typein="'+esc(key)+'" lang="de">'+ch+'</button>').join('')+'</div>'
document.addEventListener('pointerdown',event=>{
 if(event.target.closest('[data-typein]'))event.preventDefault()
})
document.addEventListener('click',event=>{
 const b=event.target.closest('[data-typein]')
 if(!b)return
 const input=document.getElementById(b.dataset.typein)
 if(!input||!input.isConnected||input.readOnly||input.disabled||!input.setRangeText)return
 const from=input.selectionStart,to=input.selectionEnd
 if(input.maxLength>0&&input.value.length-(to-from)+1>input.maxLength)return
 input.focus({preventScroll:true})
 input.setRangeText(b.textContent,from,to,'end')
 input.dispatchEvent(new Event('input',{bubbles:true}))
})
