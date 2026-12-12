// The parser reads primary settings. Only VALORANT can confirm an import.
const messages = {
  en: {
    guide: 'Troubleshoot an import error',
    profile: 'Paste the full profile, starting with 0 and including the P section. A color value alone is not a profile.',
    field: 'A setting or its value is missing or out of range. Copy the entire string again, including the last number.',
    color: 'Check the color setting. Copy the original profile again with its full color value.',
    extra: 'Remove any label, quotes or punctuation around the code and try again.',
    approximate: 'The custom color is missing. The preview uses white. Check the original color in VALORANT.',
    tip: 'Keep every separator and the final value. Try the example to check the preview before pasting your own code.',
  },
  es: {
    guide: 'Solucionar problemas al importar',
    profile: 'Pega el perfil completo. Debe empezar por 0 e incluir la sección P. Un color por sí solo no es un perfil.',
    field: 'Falta un ajuste o hay un valor fuera de rango. Vuelve a copiar el código hasta el último número.',
    color: 'Revisa el ajuste de color. Copia de nuevo el perfil con el valor de color completo.',
    extra: 'Quita las etiquetas, las comillas o los signos de puntuación que rodean el código.',
    approximate: 'Falta el color personalizado. La vista previa usa blanco. Comprueba el color original en VALORANT.',
    tip: 'Conserva los separadores y el último valor. Prueba el ejemplo antes de pegar tu propio código.',
  },
  'pt-BR': {
    guide: 'Corrigir um erro de importação',
    profile: 'Cole o perfil inteiro. Ele começa com 0 e inclui a seção P. Só o valor da cor não basta.',
    field: 'Falta uma configuração ou há um valor fora do intervalo. Copie novamente até o último número.',
    color: 'Confira a configuração da cor. Copie o perfil de novo com o valor completo da cor.',
    extra: 'Retire nomes, aspas e sinais de pontuação em volta do código.',
    approximate: 'A cor personalizada está faltando. A prévia usa branco. Confira a cor original no VALORANT.',
    tip: 'Mantenha os separadores e o último valor. Teste o exemplo antes de colar seu código.',
  },
  'zh-CN': {
    guide: '排查准星导入失败',
    profile: '请粘贴以 0 开头、包含 P 段的完整准星代码。单独的色值不能当作准星代码。',
    field: '有设置缺失或数值超出范围。请重新复制整段代码，别漏掉最后一个数字。',
    color: '颜色设置有误，请从原始配置中重新复制包含完整色值的代码。',
    extra: '去掉代码前后的名称、引号或标点，再试一次。',
    approximate: '没有读到自定义色值，暂用白色预览。请在游戏中核对原色。',
    tip: '保留所有分隔符和最后一个数值。可以先看示例效果，再粘贴自己的代码。',
  },
  ja: {
    guide: 'インポートできないときは',
    profile: '0で始まり、Pの項目を含むコード全体を貼り付けてください。色の値だけでは読み取れません。',
    field: '設定が抜けているか、値が範囲外です。末尾の数字までコピーし直してください。',
    color: '色の設定を確認し、色の値を含む元のコード全体をコピーし直してください。',
    extra: 'コードの前後にある名前や引用符、句読点を削除してください。',
    approximate: 'カスタムカラーの値がないため白で表示しています。元の色はゲーム内で確認してください。',
    tip: '区切り記号と最後の数値まで含めてください。サンプルで表示を確認してから、自分のコードを貼り付けられます。',
  },
}

export function decoderHelp(locale) {
  return messages[locale] || messages.en
}

export function decoderError(locale, error) {
  const copy = decoderHelp(locale)
  if (error.code === 'invalidColor') return copy.color
  if (error.code === 'invalidChars') return copy.extra
  if (error.code === 'invalidField') return copy.field
  return copy.profile
}
