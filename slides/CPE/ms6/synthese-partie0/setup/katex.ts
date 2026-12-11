import { defineKatexSetup } from '@slidev/types'

export default defineKatexSetup(() => ({
  macros: {
  "\\familydefault": "\\sfdefault",
  "\\setAudienceOptions": "\n\\ifnum\\pdf@strcmp{\\CurrentAudience}{#1}=\\z@\n\t#2\n\\fi\n",
  "\\name": "\\def\\@name{#1}",
  "\\logocpe": "\\def\\@logocpe{#1}",
  "\\academicYear": "\\def\\@academicYear{#1}",
  "\\level": "\\def\\@level{#1}",
  "\\titlei": "\\def\\@titlei{#1}",
  "\\titleii": "\\def\\@titleii{#1}",
  "\\titleiii": "\\def\\@titleiii{#1}",
  "\\address": "\\def\\@address{#1}",
  "\\email": "\\def\\@email{#1}",
  "\\addressBis": "\\def\\@addressBis{#1}",
  "\\emailBis": "\\def\\@emailBis{#1}",
  "\\addressTer": "\\def\\@addressTer{#1}",
  "\\emailTer": "\\def\\@emailTer{#1}",
  "\\affiliation": "\\def\\@affiliation{#1}",
  "\\displaylogo": "\\begin{flushleft}\n\t\\includegraphics[scale=#1]{\\@logocpe}\n\\end{flushleft}",
  "\\baselinestretch": "1",
  "\\barre": "\n   \\settowidth{\\textlarg}{#1}\n   #1\\hspace{-\\textlarg}\\rule[0.5ex]{\\textlarg}{0.5pt}",
  "\\redbf": "\\textbf{\\red{#1}}",
  "\\greenbf": "\\textbf{\\green{#1}}",
  "\\bluebf": "\\textbf{\\blue{#1}}",
  "\\orangebf": "\\textbf{\\orange{#1}}",
  "\\darkredbf": "\\textbf{\\darkred{#1}}"
},
  throwOnError: false,
}))
