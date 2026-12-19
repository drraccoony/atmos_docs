// mdbook only supports its built-in theme ids, so the Atmos theme lives
// under "navy". Show it as "Atmos" in the theme menu.
document.querySelectorAll('#mdbook-theme-navy').forEach((button) => {
    button.textContent = 'Atmos';
});
