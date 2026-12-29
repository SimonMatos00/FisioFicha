import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AnamneseTypePicker from '../Anamnese/components/AnamneseTypePicker.jsx'
import ChoiceGroup from '../../shared/components/form/ChoiceGroup.jsx'
import Icon from '../../shared/components/ui/Icon.jsx'
import { prefillFrom } from '../Anamnese/models/index.js'
import { usePatients } from './context/PatientsContext.jsx'
import { useToast } from '../../shared/context/ToastContext.jsx'
import { ESCOLARIDADE, ESTADO_CIVIL, SEXO, UFS } from '../../shared/data/options.js'
import { calcAge, maskCPF, maskPhone } from '../../shared/utils/format.js'

const EMPTY = {
  nome: '',
  nascimento: '',
  sexo: '',
  cpf: '',
  endereco: '',
  cidade: '',
  estado: '',
  telefone: '',
  profissao: '',
  escolaridade: '',
  estadoCivil: '',
  anamneseTipo: '',
  observacoes: '',
}

export default function NewPatient() {
  const { addPatient } = usePatients()
  const toast = useToast()
  const navigate = useNavigate()
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})

  const setValue = (key, value) => setForm((f) => ({ ...f, [key]: value }))
  const bind = (key, mask) => ({
    id: key,
    value: form[key],
    onChange: (e) => setValue(key, mask ? mask(e.target.value) : e.target.value),
    'aria-invalid': errors[key] ? true : undefined,
  })
  const age = calcAge(form.nascimento)

  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.nome.trim()) errs.nome = 'Informe o nome completo.'
    if (form.cpf && form.cpf.replace(/\D/g, '').length !== 11) errs.cpf = 'CPF incompleto.'
    if (!form.anamneseTipo) errs.anamneseTipo = 'Escolha o tipo de anamnese.'
    setErrors(errs)
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => document.querySelector('[aria-invalid="true"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
      return
    }
    const data = { ...form, nome: form.nome.trim() }
    const id = addPatient({ ...data, anamneses: { [form.anamneseTipo]: prefillFrom(data) } })
    toast('Paciente cadastrado')
    navigate(`/pacientes/${id}?aba=anamnese`)
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="page-head">
        <div>
          <Link to="/pacientes" className="back-link">
            <Icon name="chevronLeft" size={16} /> Pacientes
          </Link>
          <h1>Cadastrar paciente</h1>
          <p>Campos com * são obrigatórios. Os dados pessoais já preenchem a anamnese.</p>
        </div>
      </div>

      <div className="stack">
        <section className="card">
          <h2 className="section-title">
            <span className="section-title__n">1</span> Dados pessoais
          </h2>
          <div className="form-grid">
            <div className="field">
              <label className="field__label" htmlFor="nome">
                Nome completo <span className="req">*</span>
              </label>
              <input className={`input ${errors.nome ? 'has-error' : ''}`} autoComplete="off" {...bind('nome')} />
              {errors.nome && <p className="field-error">{errors.nome}</p>}
            </div>
            <div className="field field--half">
              <label className="field__label" htmlFor="nascimento">
                Data de nascimento
              </label>
              <input className="input" type="date" {...bind('nascimento')} />
            </div>
            <div className="field field--half">
              <span className="field__label">Idade</span>
              <output className="computed">{age !== null ? `${age} ${age === 1 ? 'ano' : 'anos'}` : 'Calculada pela data'}</output>
            </div>
            <div className="field">
              <span className="field__label">Sexo</span>
              <ChoiceGroup options={SEXO} value={form.sexo} onChange={(v) => setValue('sexo', v)} label="Sexo" />
            </div>
            <div className="field field--half">
              <label className="field__label" htmlFor="cpf">
                CPF
              </label>
              <input className={`input ${errors.cpf ? 'has-error' : ''}`} inputMode="numeric" placeholder="000.000.000-00" {...bind('cpf', maskCPF)} />
              {errors.cpf && <p className="field-error">{errors.cpf}</p>}
            </div>
            <div className="field field--half">
              <label className="field__label" htmlFor="telefone">
                Telefone
              </label>
              <input className="input" type="tel" placeholder="(00) 00000-0000" {...bind('telefone', maskPhone)} />
            </div>
          </div>
        </section>

        <section className="card">
          <h2 className="section-title">
            <span className="section-title__n">2</span> Endereço
          </h2>
          <div className="form-grid">
            <div className="field">
              <label className="field__label" htmlFor="endereco">
                Endereço
              </label>
              <input className="input" placeholder="Rua, número, complemento" {...bind('endereco')} />
            </div>
            <div className="field field--half">
              <label className="field__label" htmlFor="cidade">
                Cidade
              </label>
              <input className="input" {...bind('cidade')} />
            </div>
            <div className="field field--third">
              <label className="field__label" htmlFor="estado">
                Estado
              </label>
              <select className="select" {...bind('estado')}>
                <option value="">UF</option>
                {UFS.map((uf) => (
                  <option key={uf}>{uf}</option>
                ))}
              </select>
            </div>
          </div>
        </section>

        <section className="card">
          <h2 className="section-title">
            <span className="section-title__n">3</span> Perfil
          </h2>
          <div className="form-grid">
            <div className="field field--half">
              <label className="field__label" htmlFor="profissao">
                Profissão
              </label>
              <input className="input" {...bind('profissao')} />
            </div>
            <div className="field field--half">
              <label className="field__label" htmlFor="escolaridade">
                Escolaridade
              </label>
              <select className="select" {...bind('escolaridade')}>
                <option value="">Selecione…</option>
                {ESCOLARIDADE.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>
            <div className="field field--half">
              <label className="field__label" htmlFor="estadoCivil">
                Estado civil
              </label>
              <select className="select" {...bind('estadoCivil')}>
                <option value="">Selecione…</option>
                {ESTADO_CIVIL.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>
          </div>
        </section>

        <section className="card">
          <h2 className="section-title">
            <span className="section-title__n">4</span> Tipo de anamnese <span className="req">*</span>
          </h2>
          <p className="muted section-sub">Define o formulário de avaliação da ficha. Pode ser trocado depois.</p>
          <AnamneseTypePicker value={form.anamneseTipo} onChange={(v) => setValue('anamneseTipo', v)} invalid={!!errors.anamneseTipo} />
          {errors.anamneseTipo && <p className="field-error">{errors.anamneseTipo}</p>}
        </section>

        <section className="card">
          <h2 className="section-title">
            <span className="section-title__n">5</span> Comentários / observações
          </h2>
          <textarea className="textarea" rows={4} placeholder="Encaminhamento, responsável, informações relevantes…" aria-label="Comentários" {...bind('observacoes')} />
        </section>

        <div className="actionbar">
          <Link to="/pacientes" className="btn btn--ghost">
            Cancelar
          </Link>
          <button type="submit" className="btn btn--primary">
            <Icon name="save" size={18} /> Salvar paciente
          </button>
        </div>
      </div>
    </form>
  )
}
