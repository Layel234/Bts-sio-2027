
function lireNombre(id)
{
    var texte = document.getElementById(id).value.trim().replace(",", ".");
    var nombre = parseFloat(texte);

    if (texte === "" || isNaN(nombre) || !isFinite(Number(texte)))
    {
        afficher("Erreur : saisissez un nombre valide");
        return null;
    }
    return nombre;
}

function afficher(message)
{
    document.getElementById("resultat").value = message;
}

function somme()
{
    var a = lireNombre("t1");
    var b = lireNombre("t2");
    if (a === null || b === null) return;

    afficher(a + b);
}

function soustraction()
{
    var a = lireNombre("t1");
    var b = lireNombre("t2");
    if (a === null || b === null) return;

    afficher(a - b);
}

function produit()
{
    var a = lireNombre("t1");
    var b = lireNombre("t2");
    if (a === null || b === null) return;

    afficher(a * b);
}

function division()
{
    var a = lireNombre("t1");
    var b = lireNombre("t2");
    if (a === null || b === null) return;

    if (b === 0)
    {
        afficher("Erreur : division par zéro impossible");
        return;
    }
    afficher(a / b);
}

function permutation()
{
    var temp = document.getElementById("t1").value;
    document.getElementById("t1").value = document.getElementById("t2").value;
    document.getElementById("t2").value = temp;
}

function parite()
{
    var a = lireNombre("t1");
    if (a === null)
    {
        document.getElementById("pair").value = "";
        return;
    }

    if (!Number.isInteger(a))
    {
        document.getElementById("pair").value = "Pas un entier";
    }
    else if (a % 2 === 0)
    {
        document.getElementById("pair").value = "Pair";
    }
    else
    {
        document.getElementById("pair").value = "Impair";
    }
}

function effacer()
{
    document.getElementById("t1").value = "";
    document.getElementById("t2").value = "";
    document.getElementById("resultat").value = "";
    document.getElementById("pair").value = "";
}
