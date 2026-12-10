"""Fixed protection on a walk: iron ladders, chains, cables or fixed ropes.

RULES.md holds a walk with them like T3, because a dog can't use them. parseoa.py
runs equip_words() on a board page's description and tips; step1_2.py holds any
walk it returns words for.

It reads the Italian page the lane fetches (/it/r/<id>), so most wordings are
Italian; a few untranslated pages keep German or French words, so those are in too.
"""
import re

EQUIP = re.compile(
    # metal cables, safety cords, fixed ropes and chains named directly
    r"cordin[oi] metallic\w*|cordin[oi] di sicurezza"
    r"|cav[oi] (?:metallic\w*|d.acciaio|di sicurezza)"
    r"|fun[ei] (?:metallic\w*|d.acciaio|di sicurezza|fiss[ae])"
    r"|catene? (?:metallic\w*|di ferro|d.acciaio|di sicurezza)|corde? fiss[ae]"
    # "protetti con cordini", "assicurato da una fune", "attrezzato con catene"
    r"|(?:attrezzat|protett|assicurat)[oaie] (?:da|con) (?:una? |dei |delle |degli |l.)?"
    r"(?:cav[oi]|cord[ae]|cordin[oi]|caten[ae](?! montuos)|fun[ei])\b"
    r"|attrezzat[oaie] con (?:una? )?corrimano|corrimano metallico"
    # iron ladders and rungs, via ferrata
    r"|scal[ae] (?:di ferro|in ferro|metallic\w*|a pioli)|\bpioli\b|staffe (?:metallic\w*|di ferro)"
    r"|\bvia ferrata\b"
    # German and French
    r"|drahtseil\w*|seil(?:versichert|gesichert)\w*|eisenleiter\w*"
    r"|c[âa]bles? (?:m[ée]talliques?|d.acier|de s[ée]curit[ée])"
    r"|mains? courantes? (?:m[ée]talliques?|en c[âa]ble|c[âa]bl[ée]es?)"
    r"|[ée]chelles? (?:m[ée]talliques?|en fer|de fer)|cha[îi]nes? (?:m[ée]talliques?|de s[ée]curit[ée])",
    re.I)

# Words that must not hold a walk, and why:
# - "Attrezzatura" (the gear section) and a bare "Ferrata" (a surname) never match EQUIP.
# - "catena montuosa" is a mountain range; a bare "corrimano" is a railing on a lane or bridge;
#   "Klettersteig" turns up in nearby waypoint names. None of them are in EQUIP.
# - Same sentence, before the match: a stock Tyrol disclaimer ("Non tutte le rocce o precipizi sono
#   protetti da corde o ringhiere") and the CAI grade legend ("EEA … indica percorsi attrezzati con funi").
NOT_THIS_WALK = re.compile(r"\bnon tutt[ieoa]\b|\bindica (?:percorsi|sentieri|itinerari)\b", re.I)


def equip_words(text):
    """The fixed-protection words in text, lower case, first seen first, no repeats."""
    out = []
    for m in EQUIP.finditer(text):
        sentence = re.split(r"[.!?|]", text[max(0, m.start() - 120):m.start()])[-1]
        if NOT_THIS_WALK.search(sentence):
            continue
        out.append(m.group(0).strip().lower())
    return list(dict.fromkeys(out))
