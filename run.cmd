@echo off
setlocal EnableExtensions DisableDelayedExpansion

rem Use a pasta onde este arquivo esta salvo como pasta da atividade.
set "AULA_WORKSPACE=%~dp0Aula-sem-autocompletar.code-workspace"

rem Reutilize o workspace em execucoes seguintes e preserve edicoes nele.
if exist "%AULA_WORKSPACE%" goto abrir
(
    echo {
    echo   "folders": [
    echo     {
    echo       "path": "."
    echo     }
    echo   ],
    echo   "settings": {
    echo     "editor.quickSuggestions": {
    echo       "other": "off",
    echo       "comments": "off",
    echo       "strings": "off"
    echo     },
    echo     "editor.suggestOnTriggerCharacters": false,
    echo     "editor.inlineSuggest.enabled": false,
    echo     "editor.tabCompletion": "off",
    echo     "editor.snippetSuggestions": "none",
    echo     "editor.wordBasedSuggestions": "off",
    echo     "editor.parameterHints.enabled": false,
    echo     "editor.autoClosingBrackets": "never",
    echo     "editor.autoClosingQuotes": "never",
    echo     "editor.linkedEditing": false,
    echo     "html.autoClosingTags": false,
    echo     "html.autoCreateQuotes": false,
    echo     "emmet.showExpandedAbbreviation": "never",
    echo     "emmet.triggerExpansionOnTab": false,
    echo     "chat.disableAIFeatures": true,
    echo     "[html]": {
    echo       "editor.quickSuggestions": {
    echo         "other": "off",
    echo         "comments": "off",
    echo         "strings": "off"
    echo       },
    echo       "editor.suggestOnTriggerCharacters": false,
    echo       "editor.inlineSuggest.enabled": false,
    echo       "editor.tabCompletion": "off",
    echo       "editor.snippetSuggestions": "none",
    echo       "editor.wordBasedSuggestions": "off",
    echo       "editor.parameterHints.enabled": false,
    echo       "editor.autoClosingBrackets": "never",
    echo       "editor.autoClosingQuotes": "never",
    echo       "editor.linkedEditing": false
    echo     },
    echo     "[css]": {
    echo       "editor.quickSuggestions": {
    echo         "other": "off",
    echo         "comments": "off",
    echo         "strings": "off"
    echo       },
    echo       "editor.suggestOnTriggerCharacters": false,
    echo       "editor.inlineSuggest.enabled": false,
    echo       "editor.tabCompletion": "off",
    echo       "editor.snippetSuggestions": "none",
    echo       "editor.wordBasedSuggestions": "off",
    echo       "editor.parameterHints.enabled": false,
    echo       "editor.autoClosingBrackets": "never",
    echo       "editor.autoClosingQuotes": "never",
    echo       "editor.linkedEditing": false
    echo     },
    echo     "[javascript]": {
    echo       "editor.quickSuggestions": {
    echo         "other": "off",
    echo         "comments": "off",
    echo         "strings": "off"
    echo       },
    echo       "editor.suggestOnTriggerCharacters": false,
    echo       "editor.inlineSuggest.enabled": false,
    echo       "editor.tabCompletion": "off",
    echo       "editor.snippetSuggestions": "none",
    echo       "editor.wordBasedSuggestions": "off",
    echo       "editor.parameterHints.enabled": false,
    echo       "editor.autoClosingBrackets": "never",
    echo       "editor.autoClosingQuotes": "never",
    echo       "editor.linkedEditing": false
    echo     }
    echo   }
    echo }
) > "%AULA_WORKSPACE%"
if errorlevel 1 goto erro

:abrir
set "VS_CODE_EXE=%LOCALAPPDATA%\Programs\Microsoft VS Code\Code.exe"
if exist "%VS_CODE_EXE%" goto iniciar
set "VS_CODE_EXE=%ProgramFiles%\Microsoft VS Code\Code.exe"
if exist "%VS_CODE_EXE%" goto iniciar
set "VS_CODE_EXE=%ProgramFiles(x86)%\Microsoft VS Code\Code.exe"
if exist "%VS_CODE_EXE%" goto iniciar

rem Para instalacoes fora das pastas padrao, abra o workspace pelo menu.
echo Abra o VS Code e escolha File ^> Open Workspace from File.
echo Selecione "%AULA_WORKSPACE%".
pause
exit /b 0

:iniciar
start "" "%VS_CODE_EXE%" --new-window "%AULA_WORKSPACE%"
if errorlevel 1 goto erro
exit /b 0

:erro
echo Nao foi possivel criar ou abrir o workspace da aula.
echo Use uma pasta em que voce possa salvar arquivos.
pause
exit /b 1
