import { useState, type ChangeEvent, type SubmitEvent, useEffect } from 'react'
import type {Color, Role, Palette} from './types'

const ROLES: { value: Role; title: string }[] = [
  { value: 'primary', title: 'Основний' },
  { value: 'secondary', title: 'Додатковий' },
  { value: 'accent', title: 'Акцент' },
  { value: 'background', title: 'Фон' },
  { value: 'text', title: 'Текст' },
]

const COLORS_KEY = 'palette:colors'
const PALETTES_KEY = 'palette:palettes'


function getRoleTitle(role: Role): string {
  const foundRole = ROLES.find((r) => r.value === role)
  return foundRole ? foundRole.title : ''
}


function LoadColors(): Color[] {
  const storedColors = localStorage.getItem(COLORS_KEY)
  return storedColors ? JSON.parse(storedColors) : []
}

function LoadPalettes(): Palette[] {
  const storedPalettes = localStorage.getItem(PALETTES_KEY)
  return storedPalettes ? JSON.parse(storedPalettes) : []
}

function FormatDate(timestamp: number): string {
  const date = new Date(timestamp)
  return date.toLocaleDateString('uk-UA')
}

function App() {
  const [colors, setColors] = useState<Color[]>(LoadColors())
  const [hex, setHex] = useState<string>('#ffffff')
  const [role, setRole] = useState<Role>('primary')
  const [label, setLabel] = useState<string>('')
  
  const [palettes, setPalettes] = useState<Palette[]>(LoadPalettes())
  const [paletteTitle, setPaletteTitle] = useState<string>('')
  const canSave = colors.length > 0 && paletteTitle.trim() != ''
  const sortedPalettes = palettes.toSorted((a, b) => b.createdAt - a.createdAt)
  useEffect(() => {
    localStorage.setItem(COLORS_KEY, JSON.stringify(colors))
  }, [colors])

  useEffect(() => {
    localStorage.setItem(PALETTES_KEY, JSON.stringify(palettes))
  }, [palettes])




  function handleDelete(colorId:string){
  setColors(colors.filter((color) => color.id !== colorId))
  }

  function handleColorChange(event: ChangeEvent<HTMLInputElement>){
    setHex(event.target.value)

  }

  function handleRoleChange(event: ChangeEvent<HTMLSelectElement>){
    setRole(event.target.value as Role)
  }

  function handleLabelChange(event: ChangeEvent<HTMLInputElement>){
    setLabel(event.target.value)
  }

  function handlePaletteChange(event: ChangeEvent<HTMLInputElement>){
    setPaletteTitle(event.target.value)
  }



  function handleSubmit(event: SubmitEvent<HTMLFormElement>){
      event.preventDefault()
      const newColor: Color = { 
        id: crypto.randomUUID(),
        role: role, 
        label: label.trim() || 'Без назви', 
        hex: hex 
      }    
      setColors([...colors, newColor])
      setLabel('')
  }
  function handleSavePalette(event: SubmitEvent<HTMLFormElement>){
      event.preventDefault()

    if (!canSave) return

      const newPalette: Palette = {
        id: crypto.randomUUID(),
        title: paletteTitle.trim() || 'Без назви',
        colors: colors,
        createdAt: Date.now()
      }


    setPalettes([...palettes, newPalette])

    setColors([])
    setPaletteTitle('')
  }
  
  
  return (
    <main className="min-h-screen font-main bg-slate-100 px-4 py-10 text-slate-900">
      <h1 className="mb-8 font-text text-4xl font-semibold text-center text-zinc-800">Мої палітри</h1>
        <div className="grid gap-8 lg:grid-cols-[1fr_320px] ">
          <section>
       
              <form className="mb-8 flex items-center gap-8 bg-zinc-300 w rounded-lg p-1 " onSubmit={handleSubmit}>
                <label className="text-md text-zinc-900">Колір:
                    <input className=" [&::-webkit-color-swatch-wrapper]:p-0
            [&::-webkit-color-swatch]:rounded-md [&::-webkit-color-swatch]:border-none
            [&::-moz-color-swatch]:rounded-md [&::-moz-color-swatch]:border-none
            border  rounded-md " type="color" value={hex} onChange={handleColorChange} />
                </label>
                <label className="text-md text-zinc-900">Роль:
                    <select value={role} onChange={handleRoleChange}>
                      {ROLES.map((r) => (
                        <option className="  "  key={r.value} value={r.value}>{r.title}</option>
                      ))}
                    </select>
                </label>
                <label className="text-md text-zinc-900">Назва:
                    <input type="text" placeholder="Наприклад для кнопки або посилання" value={label} onChange={handleLabelChange} />
                </label>
                <button type="submit">Додати колір</button>
              </form >
              <form onSubmit={handleSavePalette} className="mb-8 flex flex-wrap items-end gap-4 rounded-2xl bg-white p-6 shadow-sm">
                <label className="text-md text-zinc-900">Назва палітри: 
                  <input type="text" placeholder="Наприклад, палітра для кнопок" value={paletteTitle} onChange={handlePaletteChange} />
                </label>
                <button className="h-11 cursor-pointer rounded-lg bg-indigo-600 px-5 font-semibold text-white hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-300 disabled:cursor-not-allowed disabled:opacity-40 " disabled={!canSave} type="submit" >Додати паліту</button>
                      { !canSave && <p className="w-full text-sm text-slate-500">
                        Щоб зберегти палітру, додай хоча б один колір і введи назву.
                      </p> }
              </form>          
               { colors.length === 0 ? <p className="text-slate-500">Ще не додано жодного кольору</p> :(     
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 border-1"> 
                {colors.map((color) => { 
                  return (<div key={color.id} className="flex flex-col items-center">
                    <div className="w-45 h-45 rounded-full" style={{ backgroundColor: color.hex }} ></div>
                    <p className="mt-2 text-sm font-medium">{color.label}</p>
                    <p className="text-xs text-slate-500">{color.hex.toUpperCase()}--{getRoleTitle(color.role)}</p>
                    <button className='mt-3 bg-black text-white text-sm hover:underline' onClick={() => handleDelete(color.id)}>Видалити</button>
                  </div>)
                })}
              </div>
              )  } 
          </section>
          <aside>
            <h2 className="mb-4 text-xl font-semibold text-zinc-800">Збережені палітри</h2>
            {sortedPalettes.length === 0 ? <p className="text-slate-500">Ще не збережено жодної палітри</p> : (
              <div className="flex flex-col gap-4">
                {sortedPalettes.map((palette) => (
                  <div key={palette.id} className="rounded-lg bg-white p-4 shadow-sm">
                      <h3 className="mb-2 text-lg font-medium text-zinc-800">{palette.title}</h3>
                      <p className="text-xs text-slate-500">
                      {FormatDate(palette.createdAt)} · кольорів: {palette.colors.length}
                      </p>
                      <div className="mt-3 flex h-8 overflow-hidden rounded-lg border border-slate-200">
                        {palette.colors.map((color) => (
                          <div key={color.id} className="flex-1" style={{ backgroundColor: color.hex }} />
                        ))}
                      </div>
                  </div>
                ))}
              </div>
            )}
          </aside>
        </div>
    </main>
  )
}

export default App