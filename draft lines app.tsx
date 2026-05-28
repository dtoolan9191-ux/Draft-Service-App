import React, { useState, useEffect, useMemo } from 'react';
import { MapPin, Droplets, Plus, Check, X, Clock, AlertCircle, Edit3, ChevronRight, ChevronDown, Search, Filter, CheckCircle2, XCircle, Beer, ClipboardList, Trash2, Save, Tag, ArrowUpDown, Phone, User, FileText, Info, Mail, Send, Copy, FileDown, Calendar } from 'lucide-react';

const SEED_DATA = {"cities_order":["Kittery","York","Cape Neddick","S Berwick","Ogunquit","Berwick","N Berwick","Wells","Kennebunkport","Kennebunk","Arundel","Sanford","Springvale","Biddeford","Saco","Old Orchard Bch","Lyman","Shapleigh","Scarborough","Hollis","S Portland","Portland","Westbrook","Bailey Island","Falmouth","Harpswell","Cumberland","Windham","Georgetown","Yarmouth","Cornish","N Yarmouth","Freeport","Gray","Bath","Brunswick","Woolwich","Topsham","E Sebago","Casco","Naples","Fryeburg","Bridgton","Harrison","Waterford"],"accounts":[{"id":"Blue Mermaid|Kittery","name":"Blue Mermaid","city":"Kittery","supervisor":"Daniel Toolan","rep":"Caitlin Yee","lines":[{"item":"AUSTIN ST RALLY SESSION IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST SIX GRAIN MILK STOUT 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CARLSON HONEY CRISP CIDER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"MOAT MOUNTAIN CZECH PILSNER 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE LONGSHORE STOUT 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Buoy Shack|Kittery","name":"Buoy Shack","city":"Kittery","supervisor":"Daniel Toolan","rep":"Caitlin Yee","lines":[{"item":"RISING TIDE BACK COVE PILSNER 1/6 BBL","units2026":5,"units2025":5,"type":"Permanent"}]},{"id":"Loco Coco'S Tacos|Kittery","name":"Loco Coco'S Tacos","city":"Kittery","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"WOODLAND FARMS BLINKY IPA 1/6 BBL","units2026":4,"units2025":4,"type":"Permanent"},{"item":"NORTH COUNTRY HONEY BADGER 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"HOBBS HI JACK! NEIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"NORTH COUNTRY ORIGINAL PRESS 1/6 BBL","units2026":1,"units2025":2,"type":"Rotating"}]},{"id":"Maine Beer Cafe|Kittery","name":"Maine Beer Cafe","city":"Kittery","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":7,"units2025":10,"type":"Permanent"},{"item":"BOOTHBAY LOBSTER BAKE LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC GIGANTIC DAD PANTS 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION BURNSIDE BROWN 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"MOAT MOUNTAIN MISS V BLUEBERRY 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Ore Nell'S Bbq|Kittery","name":"Ore Nell'S Bbq","city":"Kittery","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"MOAT MOUNTAIN CZECH PILSNER 1/6 BBL","units2026":12,"units2025":2,"type":"Permanent"},{"item":"RICKER HILL CIDER GOLD 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"}]},{"id":"Roberts Maine Grll|Kittery","name":"Roberts Maine Grll","city":"Kittery","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":3,"units2025":2,"type":"Rotating"},{"item":"BLAZE KOLSCH 1/6 BBL","units2026":3,"units2025":2,"type":"Rotating"},{"item":"NORTH COUNTRY FIRE STARTER 1/6 BBL","units2026":2,"units2025":1,"type":"Rotating"},{"item":"RISING TIDE MITA PALE ALE 1/6 BBL","units2026":2,"units2025":2,"type":"Rotating"},{"item":"AUSTIN ST LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BANGOR BEER BRITE LAGER 1/6 BBL","units2026":1,"units2025":4,"type":"Rotating"},{"item":"CUSHNOC HARD TELLIN LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE CONTEE KOLSCH 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"DEFINITIVE PILS 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION AFTERGLOW IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION EPIPHANY DIPA 1/6 BBL","units2026":1,"units2025":3,"type":"Rotating"},{"item":"FOUNDATION RIVERTON FLYER PILS 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"MASON HIPSTER APOCALYPSE IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"NORTH COUNTRY WULF KITTY 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"WOODLAND FARMS BLINKY IPA 1/6 BBL","units2026":1,"units2025":2,"type":"Rotating"}]},{"id":"Rudders Public House|Kittery","name":"Rudders Public House","city":"Kittery","supervisor":"Daniel Toolan","rep":"Caitlin Yee","lines":[{"item":"RISING TIDE BACK COVE PILSNER 1/2 BBL","units2026":7,"units2025":0,"type":"Permanent"}]},{"id":"The Black Birch|Kittery","name":"The Black Birch","city":"Kittery","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"RISING TIDE DANCING DAFFODILS HELLE 1/6BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST PACTOLIAN PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"CUSHNOC KRESGE KOLSCH 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE LEEWAY ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"WOODLAND FARMS PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"The Corner Pub|Kittery","name":"The Corner Pub","city":"Kittery","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":3,"units2025":1,"type":"Rotating"},{"item":"CUSHNOC ALL SOULS IPA 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE CONTEE KOLSCH 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST RALLY SESSION IPA 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"DEFINITIVE IPA 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"}]},{"id":"Weathervane - Kittery|Kittery","name":"Weathervane - Kittery","city":"Kittery","supervisor":"Daniel Toolan","rep":"Caitlin Yee","lines":[{"item":"BOOTHBAY LOBSTER BAKE LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE RAINDROPS BLUBRY 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"HOBBS BLACK SHEEP PILSNER 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"NOTCH FRENCH DISKO 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"WOODLAND FARMS BIG EFFIN PORTER 1/6BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"WOODLAND FARMS ROSSA SANGUE %1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"When Pigs Fly Pizzaria|Kittery","name":"When Pigs Fly Pizzaria","city":"Kittery","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"ATHLETIC NA RUN WILD IPA 1/4 BBL","units2026":6,"units2025":0,"type":"Permanent"},{"item":"BLAZE BAYVIEW NEIPA 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC LAWYER UP PORTER 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION FETCH HAZY IPA 1/6 BBL","units2026":2,"units2025":2,"type":"Rotating"},{"item":"HOBBS HI JACK! NEIPA 1/6 BBL","units2026":2,"units2025":1,"type":"Rotating"},{"item":"AUSTIN ST FLORENS IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST PACTOLIAN PILSNER 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST SUCCINCT GERMAN %PORTER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BANGOR BEER CATCHPHRASE IPA 1/6 BBL","units2026":1,"units2025":2,"type":"Rotating"},{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC CROSSTOWN IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC GIGANTIC DAD PANTS 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE BEHIND NEIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE PLAIN JANE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"HOBBS HOLD MY JUICE BOX DNEIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"MASON HIPSTER APOCALYPSE IPA 1/6 BBL","units2026":1,"units2025":2,"type":"Rotating"},{"item":"MASON STOUT 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE MITA PALE ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE PUFFIN PARTY HAZY IPA 1/6 BBL","units2026":1,"units2025":2,"type":"Rotating"},{"item":"RISING TIDE STRIPER SEASON ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Cape Neddick Lobster Pnd|York","name":"Cape Neddick Lobster Pnd","city":"York","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":3,"units2025":1,"type":"Rotating"},{"item":"BOOTHBAY THIRSTY BOTANIST 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Some Brewing Company|York","name":"Some Brewing Company","city":"York","supervisor":"Daniel Toolan","rep":"Caitlin Yee","lines":[{"item":"BELLAFINA PROSECCO 20L KEG","units2026":5,"units2025":0,"type":"Permanent"}]},{"id":"Stones Throw|York","name":"Stones Throw","city":"York","supervisor":"Daniel Toolan","rep":"Caitlin Yee","lines":[{"item":"BELLAFINA PROSECCO 20L KEG","units2026":4,"units2025":4,"type":"Permanent"},{"item":"YORK BEACH BOON LIGHT LAGER 1/6 BBL","units2026":4,"units2025":0,"type":"Permanent"},{"item":"NOBILO SAUV BLANC 20L","units2026":3,"units2025":0,"type":"Rotating"},{"item":"WILLIAM HILL CHARD CC 20LKEG","units2026":3,"units2025":5,"type":"Rotating"}]},{"id":"The Central Rest & Bar|York","name":"The Central Rest & Bar","city":"York","supervisor":"Daniel Toolan","rep":"Caitlin Yee","lines":[{"item":"YORK BEACH FLANN SOMBR MEX LAG 1/6 BBL","units2026":7,"units2025":0,"type":"Permanent"}]},{"id":"The Ledges Golf Course|York","name":"The Ledges Golf Course","city":"York","supervisor":"Daniel Toolan","rep":"Caitlin Yee","lines":[{"item":"DEFINITIVE GOLF LAGER 1/2 BBL","units2026":1,"units2025":1,"type":"Rotating"}]},{"id":"The Nevada|York","name":"The Nevada","city":"York","supervisor":"Daniel Toolan","rep":"Caitlin Yee","lines":[{"item":"BELLAFINA PROSECCO 20L KEG","units2026":1,"units2025":3,"type":"Rotating"}]},{"id":"The York River Landing|York","name":"The York River Landing","city":"York","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"AUSTIN ST INSTANT CRUSH 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BLAZE PERCOLATE STOUT 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BOOTHBAY LOBSTER BAKE LAGER 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BOOTHBAY LOBSTER BAKE LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC CRIMSON COLT 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC CROSSTOWN IPA 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"DEFINITIVE BEHIND NEIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE CITRUS RAINDROPS 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE FALLSTREAK NEIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE RAINDROPS BLUBRY 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE RED ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION BERRY PINE JAM 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION FETCH HAZY IPA 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION JOSEF CZECH PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION RIVERTON FLYER PILS 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"HOBBS BLACK SHEEP PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"HOBBS SUGAR MOON BOURBON 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"NOTCH FRENCH DISKO 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE ANDY'S LAGER 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE LEEWAY ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE SAL'S CERVEZA 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"YORK BEACH BOON LIGHT LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Cliff House Resort & Spa|Cape Neddick","name":"Cliff House Resort & Spa","city":"Cape Neddick","supervisor":"Daniel Toolan","rep":"Caitlin Yee","lines":[{"item":"BELLAFINA PROSECCO 20L KEG","units2026":14,"units2025":0,"type":"Permanent"},{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":8,"units2025":11,"type":"Permanent"}]},{"id":"Walkers|Cape Neddick","name":"Walkers","city":"Cape Neddick","supervisor":"Daniel Toolan","rep":"Caitlin Yee","lines":[{"item":"BANGOR BEER CATCHPHRASE IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BOOTHBAY KEN BROWN ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Hawks Nest Kitchen & Bar|S Berwick","name":"Hawks Nest Kitchen & Bar","city":"S Berwick","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"NORTH COUNTRY ORIGINAL PRESS 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"}]},{"id":"Odd Fellows Tavern|S Berwick","name":"Odd Fellows Tavern","city":"S Berwick","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"RISING TIDE MITA PALE ALE 1/6 BBL","units2026":6,"units2025":6,"type":"Permanent"},{"item":"NORTH COUNTRY FIRE STARTER 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"HOBBS HI JACK! NEIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Stage House Inn|S Berwick","name":"Stage House Inn","city":"S Berwick","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"RISING TIDE SAL'S CERVEZA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Barnacle Billy'S|Ogunquit","name":"Barnacle Billy'S","city":"Ogunquit","supervisor":"Daniel Toolan","rep":"Caitlin Yee","lines":[{"item":"AUSTIN ST LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION BURNSIDE BROWN 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Barnacle Billy'S Etc|Ogunquit","name":"Barnacle Billy'S Etc","city":"Ogunquit","supervisor":"Daniel Toolan","rep":"Caitlin Yee","lines":[{"item":"DEFINITIVE RED ALE 1/6 BBL","units2026":2,"units2025":1,"type":"Rotating"},{"item":"AUSTIN ST LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"}]},{"id":"Beachfire|Ogunquit","name":"Beachfire","city":"Ogunquit","supervisor":"Daniel Toolan","rep":"Caitlin Yee","lines":[{"item":"MOAT MOUNTAIN MISS V BLUEBERRY 1/2 BBL","units2026":5,"units2025":4,"type":"Permanent"},{"item":"AUSTIN ST PATINA PALE ALE 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Cornerstone|Ogunquit","name":"Cornerstone","city":"Ogunquit","supervisor":"Daniel Toolan","rep":"Caitlin Yee","lines":[{"item":"AUSTIN ST PACTOLIAN PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BANGOR BEER CATCHPHRASE IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC DOUBLE DAD PANTS DIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"WOODLAND FARMS CZECH PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Hooks Chill & Grill|Ogunquit","name":"Hooks Chill & Grill","city":"Ogunquit","supervisor":"Daniel Toolan","rep":"Caitlin Yee","lines":[{"item":"CUSHNOC GIGANTIC DAD PANTS 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Mc Perkins Cove|Ogunquit","name":"Mc Perkins Cove","city":"Ogunquit","supervisor":"Daniel Toolan","rep":"Caitlin Yee","lines":[{"item":"FOUNDATION BURNSIDE BROWN 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE STRIPER SEASON ALE 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"The Maine Catch|Ogunquit","name":"The Maine Catch","city":"Ogunquit","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":1,"units2025":2,"type":"Rotating"},{"item":"CUSHNOC HARD TELLIN LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE CONTEE KOLSCH 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"The Trident Inn|Ogunquit","name":"The Trident Inn","city":"Ogunquit","supervisor":"Daniel Toolan","rep":"Caitlin Yee","lines":[{"item":"BELLAFINA PROSECCO 20L KEG","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Links At Outlook|Berwick","name":"Links At Outlook","city":"Berwick","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"WOODLAND FARMS BLINKY IPA 1/6 BBL","units2026":7,"units2025":11,"type":"Permanent"},{"item":"MOAT MOUNTAIN CZECH PILSNER 1/6 BBL","units2026":4,"units2025":1,"type":"Permanent"}]},{"id":"Johnson'S Seafood|N Berwick","name":"Johnson'S Seafood","city":"N Berwick","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"HOBBS TOUCAN HEFE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"WOODLAND FARMS ANTICIPATORY DIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Feile Restaurant & Pub|Wells","name":"Feile Restaurant & Pub","city":"Wells","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"AUSTIN ST PACTOLIAN PILSNER 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"BLAZE BAILEY BOY COFFEE BROWN 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Hobbs Harborside|Wells","name":"Hobbs Harborside","city":"Wells","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"HOBBS HI JACK! NEIPA 1/6 BBL","units2026":7,"units2025":4,"type":"Permanent"},{"item":"BLAZE OPEN MIC SESSION IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC KRESGE KOLSCH 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE PARTICLES NE DIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE STRIPER SEASON ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Litchfield'S Bar & Grill|Wells","name":"Litchfield'S Bar & Grill","city":"Wells","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"HOBBS HI JACK! NEIPA 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST PACTOLIAN PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BLAZE BAILEY BOY COFFEE BROWN 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE RED ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Mike'S Clam Shack|Wells","name":"Mike'S Clam Shack","city":"Wells","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":2,"units2025":1,"type":"Rotating"},{"item":"MOAT MOUNTAIN CZECH PILSNER 1/6 BBL","units2026":2,"units2025":2,"type":"Rotating"},{"item":"DEFINITIVE IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION EPIPHANY DIPA 1/6 BBL","units2026":1,"units2025":4,"type":"Rotating"},{"item":"RISING TIDE MITA PALE ALE 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"}]},{"id":"The Steakhouse|Wells","name":"The Steakhouse","city":"Wells","supervisor":"Daniel Toolan","rep":"Caitlin Yee","lines":[{"item":"CUSHNOC LAWYER UP PORTER 1/6 BBL","units2026":3,"units2025":3,"type":"Rotating"}]},{"id":"Alisson'S|Kennebunkport","name":"Alisson'S","city":"Kennebunkport","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"CUSHNOC RUST BUCKET RED ALE 1/6 BBL","units2026":7,"units2025":0,"type":"Permanent"},{"item":"FOUNDATION BURNSIDE BROWN 1/6 BBL","units2026":5,"units2025":0,"type":"Permanent"},{"item":"DEFINITIVE CONTEE KOLSCH 1/6 BBL","units2026":4,"units2025":0,"type":"Permanent"},{"item":"RISING TIDE MITA PALE ALE 1/6 BBL","units2026":3,"units2025":2,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST SIX GRAIN MILK STOUT 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION RIVERTON FLYER PILS 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"MASON HIPSTER APOCALYPSE IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Port Fish & Chop House|Kennebunkport","name":"Port Fish & Chop House","city":"Kennebunkport","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"The Boathouse|Kennebunkport","name":"The Boathouse","city":"Kennebunkport","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/2 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE CONTEE KOLSCH 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Duffys Tavern Kennebunk|Kennebunk","name":"Duffys Tavern Kennebunk","city":"Kennebunk","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"BLAZE TOASTED PORTER SMORES 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC LAWYER UP PORTER 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"CUSHNOC RUST BUCKET RED ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE GOLF LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE RED ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION EPIPHANY DIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"HOBBS LODGE LIFE PORTER %1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"WOODLAND FARMS MONROE IRISH %1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"YORK BEACH DANCING MAD BCKWRDS 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Garden Street Bowl|Kennebunk","name":"Garden Street Bowl","city":"Kennebunk","supervisor":"Daniel Toolan","rep":"Caitlin Yee","lines":[{"item":"J VINEYARDS P GRIS 20LKEG","units2026":6,"units2025":5,"type":"Permanent"},{"item":"LA FREYNELL BORDEAUX %BLANC 19.5L","units2026":2,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE RED ALE 1/2 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"HOBBS BACK ROAD BROWN ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"HOBBS HOLD MY JUICE BOX DNEIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Kennebunk Inn|Kennebunk","name":"Kennebunk Inn","city":"Kennebunk","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"FOUNDATION BURNSIDE BROWN 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"}]},{"id":"Smoke Bbq|Kennebunk","name":"Smoke Bbq","city":"Kennebunk","supervisor":"Daniel Toolan","rep":"Caitlin Yee","lines":[{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":2,"units2025":2,"type":"Rotating"},{"item":"DEFINITIVE PARTICLES NE DIPA 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"FOUNDATION EPIPHANY DIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"HOBBS LODGE LIFE PORTER %1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"}]},{"id":"Wandby Landing|Kennebunk","name":"Wandby Landing","city":"Kennebunk","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"AUSTIN ST SIX GRAIN MILK STOUT 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Bandaloop|Arundel","name":"Bandaloop","city":"Arundel","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"MASON HIPSTER APOCALYPSE IPA 1/6 BBL","units2026":5,"units2025":0,"type":"Permanent"},{"item":"AUSTIN ST SIX GRAIN MILK STOUT 1/6 BBL","units2026":2,"units2025":1,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION BURNSIDE BROWN 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"RISING TIDE MITA PALE ALE 1/6 BBL","units2026":1,"units2025":2,"type":"Rotating"}]},{"id":"Dutch Elm Golf Course|Arundel","name":"Dutch Elm Golf Course","city":"Arundel","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"DEFINITIVE GOLF LAGER 1/2 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"DEFINITIVE GOLF LAGER 1/6 BBL","units2026":1,"units2025":3,"type":"Rotating"}]},{"id":"Sanford Country Club|Sanford","name":"Sanford Country Club","city":"Sanford","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"DEFINITIVE GOLF LAGER 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"}]},{"id":"Smitty'S Sanford|Sanford","name":"Smitty'S Sanford","city":"Sanford","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"BLACK BEAR DEMON STOUT 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC FROM AWAY IPL 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE CONTEE KOLSCH 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"DEFINITIVE RED ALE 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE TIMELESS LAGER 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"FOUNDATION COFFEE BURNSIDE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"HOBBS HAPPY CAMPER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"MASON CREAM ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"MOAT MOUNTAIN MISS V BLUEBERRY 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Springvale Publick House|Springvale","name":"Springvale Publick House","city":"Springvale","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"HENNIKER WORKING MANS PORTER 1/6 BBL","units2026":5,"units2025":0,"type":"Permanent"},{"item":"DEFINITIVE IPA 1/2 BBL","units2026":4,"units2025":6,"type":"Permanent"},{"item":"AUSTIN ST SIX GRAIN MILK STOUT 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"},{"item":"BOOTHBAY KEN BROWN ALE 1/6 BBL","units2026":2,"units2025":3,"type":"Rotating"},{"item":"DEFINITIVE BEHIND NEIPA 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION COFFEE BURNSIDE 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"HOBBS BLACK SHEEP PILSNER 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"MASON STOUT 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"NORTH COUNTRY ORIGINAL PRESS 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"RICKER HILL CIDER BLUEBERRY 1/2 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"RICKER HILL CIDER GOLD 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE LONGSHORE STOUT 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"}]},{"id":"Cowbell Burger Bar|Biddeford","name":"Cowbell Burger Bar","city":"Biddeford","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":4,"units2025":6,"type":"Permanent"},{"item":"DEFINITIVE IPA 1/6 BBL","units2026":3,"units2025":3,"type":"Rotating"},{"item":"BLAZE BLAZING LOVE BLUEBERRY 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BLAZE TOASTED PORTER SMORES 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BLAZE WHITEOUT IMPERIAL STOUT 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Elements|Biddeford","name":"Elements","city":"Biddeford","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"RISING TIDE ISHMAEL COPPER ALE 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"}]},{"id":"Otto'S Pizza - Saco|Saco","name":"Otto'S Pizza - Saco","city":"Saco","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE PARTICLES NE DIPA 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE BACK COVE PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"WOODLAND FARMS ROSSA SANGUE 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Jimmy The Greek'S|Old Orchard Bch","name":"Jimmy The Greek'S","city":"Old Orchard Bch","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"RICKER HILL CIDER BLUEBERRY 1/6 BBL","units2026":2,"units2025":3,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":1,"units2025":2,"type":"Rotating"},{"item":"AUSTIN ST SIX GRAIN MILK STOUT 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BLAZE BLAZING LOVE BLUEBERRY 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"BLAZE HUNKA HUNKA STOUT 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BLAZE TOASTED PORTER SMORES 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BLAZE WHITEOUT IMPERIAL STOUT 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BOOTHBAY LOBSTER BAKE LAGER 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"CUSHNOC KRESGE KOLSCH 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC LAWYER UP PORTER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC PEASANT PILSNER 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"DEFINITIVE PORTAL BLUE-RASP 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE STUFFED STOUT 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION COFFEE BURNSIDE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"HENNIKER KOLSCH 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"HOBBS HOLD MY JUICE BOX DNEIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"HOBBS LAKE LIFE PALE ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"NORTH COUNTRY FIRE STARTER 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"NORTH COUNTRY WULF KITTY 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"NOTCH PILSNER 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"SHEEPSCOT PEMAQUID 1/6 BBL","units2026":1,"units2025":2,"type":"Rotating"},{"item":"WOODLAND FARMS LONESOME PORTER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Jj'S Eatery Too|Old Orchard Bch","name":"Jj'S Eatery Too","city":"Old Orchard Bch","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"BELLAFINA PROSECCO 20L KEG","units2026":3,"units2025":3,"type":"Rotating"}]},{"id":"Surf 6|Old Orchard Bch","name":"Surf 6","city":"Old Orchard Bch","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE STRIPER SEASON ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"The Local-Oob|Old Orchard Bch","name":"The Local-Oob","city":"Old Orchard Bch","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"The Bow|Lyman","name":"The Bow","city":"Lyman","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"CUSHNOC CROSSTOWN IPA 1/6 BBL","units2026":7,"units2025":0,"type":"Permanent"},{"item":"CUSHNOC HARD TELLIN LAGER 1/2 BBL","units2026":7,"units2025":0,"type":"Permanent"},{"item":"BOOTHBAY LOBSTER BAKE LAGER 1/2 BBL","units2026":5,"units2025":0,"type":"Permanent"},{"item":"CUSHNOC KRESGE KOLSCH 1/2 BBL","units2026":5,"units2025":0,"type":"Permanent"},{"item":"WOODLAND FARMS RUBY SLIPPERS 1/6 BBL","units2026":5,"units2025":0,"type":"Permanent"},{"item":"DEFINITIVE RED ALE 1/6 BBL","units2026":4,"units2025":0,"type":"Permanent"},{"item":"FOUNDATION FETCH HAZY IPA 1/2 BBL","units2026":4,"units2025":0,"type":"Permanent"},{"item":"WOODLAND FARMS NITRO MONROE 1/6 BBL","units2026":4,"units2025":0,"type":"Permanent"},{"item":"BELLAFINA PROSECCO 20L KEG","units2026":3,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION FETCH HAZY IPA 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"},{"item":"ATHLETIC NA RUN WILD IPA 1/4 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC LAWYER UP PORTER 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION BERRY PINE JAM 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"HOBBS HAPPY CAMPER 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"NORTH COAST RASPUTIN IMP STOUT NITRO 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"RICKER HILL CIDER MAC 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"BOOTHBAY THIRSTY BOTANIST 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE RAINDROPS BLUBRY 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE RED ALE 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RICKER HILL CIDER BLUEBERRY 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Town Line Family Rest.|Lyman","name":"Town Line Family Rest.","city":"Lyman","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"CUSHNOC LAWYER UP PORTER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"HOBBS HI JACK! NEIPA 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"}]},{"id":"Local 130|Shapleigh","name":"Local 130","city":"Shapleigh","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BOOTHBAY KEN BROWN ALE 1/6 BBL","units2026":1,"units2025":3,"type":"Rotating"},{"item":"CUSHNOC LAWYER UP PORTER 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"NORTH COUNTRY DRY CIDER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE MITA PALE ALE 1/6 BBL","units2026":1,"units2025":2,"type":"Rotating"}]},{"id":"Bayley'S Lobster Pound|Scarborough","name":"Bayley'S Lobster Pound","city":"Scarborough","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":2,"units2025":1,"type":"Rotating"},{"item":"RISING TIDE MITA PALE ALE 1/6 BBL","units2026":2,"units2025":1,"type":"Rotating"}]},{"id":"Clambake|Scarborough","name":"Clambake","city":"Scarborough","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"DEFINITIVE IPA 1/2 BBL","units2026":2,"units2025":2,"type":"Rotating"},{"item":"RISING TIDE ISHMAEL COPPER ALE 1/6 BBL","units2026":2,"units2025":2,"type":"Rotating"}]},{"id":"Cowbell Scarborough|Scarborough","name":"Cowbell Scarborough","city":"Scarborough","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"DEFINITIVE FALLSTREAK NEIPA 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"ATHLETIC NA RUN WILD IPA 1/4 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC RUST BUCKET RED ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE PARTICLES NE DIPA 1/6 BBL","units2026":1,"units2025":3,"type":"Rotating"},{"item":"HOBBS BLACK SHEEP PILSNER 1/6 BBL","units2026":1,"units2025":3,"type":"Rotating"},{"item":"HOBBS HAPPY CAMPER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"WOODLAND FARMS BLINKY IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Dunstan Tap & Table|Scarborough","name":"Dunstan Tap & Table","city":"Scarborough","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/2 BBL","units2026":8,"units2025":9,"type":"Permanent"},{"item":"CUSHNOC PEASANT PILSNER 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Nonesuch River Brewing|Scarborough","name":"Nonesuch River Brewing","city":"Scarborough","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"NOBILO SAUV BLANC 20L","units2026":2,"units2025":0,"type":"Rotating"}]},{"id":"O'Reilly'S Cure|Scarborough","name":"O'Reilly'S Cure","city":"Scarborough","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"WILLIAM HILL CHARD CC 20LKEG","units2026":4,"units2025":3,"type":"Permanent"},{"item":"AUSTIN ST PATINA PALE ALE 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE PORTAL BLUE-RASP 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Portland Pie Scarborough|Scarborough","name":"Portland Pie Scarborough","city":"Scarborough","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"CUSHNOC FROM AWAY IPL 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC RUST BUCKET RED ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE RED ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Salmon Falls Country Club|Hollis","name":"Salmon Falls Country Club","city":"Hollis","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"DEFINITIVE GOLF LAGER 1/6 BBL","units2026":4,"units2025":0,"type":"Permanent"},{"item":"BLAZE TOASTED PORTER SMORES 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION EPIPHANY DIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION FETCH HAZY IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"MOAT MOUNTAIN MISS V BLUEBERRY 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE MITA PALE ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE PUFFIN PARTY HAZY IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"YORK BEACH LONG WEEKEND PALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"(%Old) Sheraton@Sable Oks|S Portland","name":"(%Old) Sheraton@Sable Oks","city":"S Portland","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"AUSTIN ST SIX GRAIN MILK STOUT 1/6 BBL","units2026":2,"units2025":2,"type":"Rotating"},{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"}]},{"id":"Broadway Bowl|S Portland","name":"Broadway Bowl","city":"S Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"RISING TIDE MITA PALE ALE 1/2 BBL","units2026":3,"units2025":6,"type":"Rotating"}]},{"id":"Docks Seafood|S Portland","name":"Docks Seafood","city":"S Portland","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"RISING TIDE MITA PALE ALE 1/2 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC ALL SOULS IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC KRESGE KOLSCH 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC RUST BUCKET RED ALE 1/6 BBL","units2026":1,"units2025":5,"type":"Rotating"},{"item":"DEFINITIVE CONTEE KOLSCH 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"}]},{"id":"Lambs|S Portland","name":"Lambs","city":"S Portland","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/2 BBL","units2026":2,"units2025":1,"type":"Rotating"}]},{"id":"Rattle Shake|S Portland","name":"Rattle Shake","city":"S Portland","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"CUSHNOC RUST BUCKET RED ALE 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"MASON CREAM ALE 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"}]},{"id":"Saltwater Grille|S Portland","name":"Saltwater Grille","city":"S Portland","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"}]},{"id":"Sopo Seafood|S Portland","name":"Sopo Seafood","city":"S Portland","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"CUSHNOC RUST BUCKET RED ALE 1/6 BBL","units2026":2,"units2025":1,"type":"Rotating"},{"item":"AUSTIN ST WALCOTT SMOKED BROWN %1/6 BBL","units2026":1,"units2025":3,"type":"Rotating"},{"item":"DEFINITIVE CONTEE KOLSCH 1/6 BBL","units2026":1,"units2025":2,"type":"Rotating"},{"item":"MASON CREAM ALE 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"}]},{"id":"The Axe Pit|S Portland","name":"The Axe Pit","city":"S Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"CUSHNOC GIGANTIC DAD PANTS 1/6 BBL","units2026":2,"units2025":14,"type":"Rotating"},{"item":"FOUNDATION BURNSIDE BROWN 1/6 BBL","units2026":2,"units2025":4,"type":"Rotating"},{"item":"CUSHNOC CHOC CHRY LAWYER UP %1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC LAWYER UP PORTER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE CONTEE KOLSCH 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"The Wicked Pickle|S Portland","name":"The Wicked Pickle","city":"S Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"FOUNDATION FETCH HAZY IPA 1/6 BBL","units2026":7,"units2025":0,"type":"Permanent"},{"item":"DEFINITIVE PILS 1/6 BBL","units2026":4,"units2025":3,"type":"Permanent"}]},{"id":"Tuscan Table|S Portland","name":"Tuscan Table","city":"S Portland","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":9,"units2025":12,"type":"Permanent"},{"item":"RISING TIDE ISHMAEL COPPER ALE 1/6 BBL","units2026":8,"units2025":9,"type":"Permanent"},{"item":"CUSHNOC PEASANT PILSNER 1/6 BBL","units2026":6,"units2025":0,"type":"Permanent"}]},{"id":"Willow'S Rest|S Portland","name":"Willow'S Rest","city":"S Portland","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"J VINEYARDS P GRIS 20LKEG","units2026":8,"units2025":5,"type":"Permanent"},{"item":"CUSHNOC RUST BUCKET RED ALE 1/6 BBL","units2026":6,"units2025":0,"type":"Permanent"},{"item":"MARK WEST P NOIR 20L","units2026":4,"units2025":0,"type":"Permanent"}]},{"id":"Amigo'S Mexican Rest.|Portland","name":"Amigo'S Mexican Rest.","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"RISING TIDE SPINNAKER HEFE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Andy'S Old Port Pub|Portland","name":"Andy'S Old Port Pub","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"DEFINITIVE PILS 1/6 BBL","units2026":7,"units2025":8,"type":"Permanent"},{"item":"RISING TIDE ANDY'S LAGER 1/2 BBL","units2026":5,"units2025":0,"type":"Permanent"},{"item":"RICKER HILL CIDER BLUEBERRY 1/6 BBL","units2026":4,"units2025":2,"type":"Permanent"},{"item":"CUSHNOC LAWYER UP PORTER 1/6 BBL","units2026":3,"units2025":3,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"BANGOR BEER BRITE LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BLAZE BLAZING LOVE BLUEBERRY 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Anoche|Portland","name":"Anoche","city":"Portland","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"NORTH COUNTRY CRAN BARRELL 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"NORTH COUNTRY FIRE STARTER 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"}]},{"id":"Another Round|Portland","name":"Another Round","city":"Portland","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"RISING TIDE PUFFIN PARTY HAZY IPA 1/6 BBL","units2026":10,"units2025":11,"type":"Permanent"},{"item":"CUSHNOC LAWYER UP PORTER 1/6 BBL","units2026":3,"units2025":4,"type":"Rotating"},{"item":"DEFINITIVE RED ALE 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"},{"item":"ATHLETIC NA RUN WILD IPA 1/4 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Aomori|Portland","name":"Aomori","city":"Portland","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"CUSHNOC HIKARI PALE 1/6 BBL","units2026":6,"units2025":0,"type":"Permanent"},{"item":"AUSTIN ST IWD 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Aomori Market-On|Portland","name":"Aomori Market-On","city":"Portland","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"CUSHNOC HIKARI PALE 1/6 BBL","units2026":4,"units2025":0,"type":"Permanent"},{"item":"CUSHNOC ALL SOULS IPA 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"}]},{"id":"Arcadia|Portland","name":"Arcadia","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"NORTH COUNTRY ORIGINAL PRESS 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST PASEO WEST COAST IPA 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Austin Street Brewery|Portland","name":"Austin Street Brewery","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"NORTH COUNTRY HONEY BADGER 1/6 BBL","units2026":4,"units2025":2,"type":"Permanent"},{"item":"BELLAFINA PROSECCO 20L KEG","units2026":3,"units2025":1,"type":"Rotating"}]},{"id":"Bird And Co.|Portland","name":"Bird And Co.","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"CUSHNOC ALL SOULS IPA 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":2,"units2025":4,"type":"Rotating"},{"item":"CUSHNOC CROSSTOWN IPA 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE TIMELESS LAGER 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST INSTANT CRUSH 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BLAZE BAYVIEW NEIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE CONTEE KOLSCH 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE PLAIN JANE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE BACK COVE PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Black Cow|Portland","name":"Black Cow","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":3,"units2025":1,"type":"Rotating"},{"item":"CUSHNOC RUST BUCKET RED ALE 1/6 BBL","units2026":3,"units2025":3,"type":"Rotating"}]},{"id":"Blue|Portland","name":"Blue","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"AUSTIN ST PACTOLIAN PILSNER 1/2 BBL","units2026":2,"units2025":2,"type":"Rotating"}]},{"id":"Boda|Portland","name":"Boda","city":"Portland","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"DEFINITIVE PILS 1/6 BBL","units2026":4,"units2025":0,"type":"Permanent"},{"item":"AUSTIN ST SIX GRAIN MILK STOUT 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE RED ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Bramhall Pub|Portland","name":"Bramhall Pub","city":"Portland","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"AUSTIN ST PACTOLIAN PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BLAZE BLAZING LOVE BLUEBERRY 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC GIGANTIC DAD PANTS 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Bruno'S Rest & Tavern|Portland","name":"Bruno'S Rest & Tavern","city":"Portland","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"DEFINITIVE PILS 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"HOBBS BLACK SHEEP PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Camp Pennant|Portland","name":"Camp Pennant","city":"Portland","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"BLAZE BLAZING LOVE BLUEBERRY 1/2 BBL","units2026":2,"units2025":0,"type":"Rotating"}]},{"id":"Cantina Calafia|Portland","name":"Cantina Calafia","city":"Portland","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"AUSTIN ST FLORENS IPA 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"SABINE ROSE 19.5L KEG","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Central Provision|Portland","name":"Central Provision","city":"Portland","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"AUSTIN ST PACTOLIAN PILSNER 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE PUFFIN PARTY HAZY IPA 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"}]},{"id":"Chaval|Portland","name":"Chaval","city":"Portland","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Congress St Bar & Grill|Portland","name":"Congress St Bar & Grill","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"DEFINITIVE PLAIN JANE 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION BURNSIDE BROWN 1/6 BBL","units2026":3,"units2025":6,"type":"Rotating"},{"item":"CUSHNOC KRESGE KOLSCH 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC RUST BUCKET RED ALE 1/6 BBL","units2026":1,"units2025":3,"type":"Rotating"}]},{"id":"David'S - Portland|Portland","name":"David'S - Portland","city":"Portland","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"FOUNDATION BURNSIDE BROWN 1/6 BBL","units2026":4,"units2025":3,"type":"Permanent"}]},{"id":"Definitive Brewing Comp|Portland","name":"Definitive Brewing Comp","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"BELLAFINA PROSECCO 20L KEG","units2026":2,"units2025":5,"type":"Rotating"}]},{"id":"Dimillo'S On The Water|Portland","name":"Dimillo'S On The Water","city":"Portland","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":9,"units2025":0,"type":"Permanent"},{"item":"NORTH COUNTRY FIRE STARTER 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"}]},{"id":"Dok Mali Thai Kitchen|Portland","name":"Dok Mali Thai Kitchen","city":"Portland","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":3,"units2025":4,"type":"Rotating"},{"item":"CUSHNOC PEASANT PILSNER 1/6 BBL","units2026":3,"units2025":3,"type":"Rotating"},{"item":"AUSTIN ST LAGER 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE CONTEE KOLSCH 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Dry Dock|Portland","name":"Dry Dock","city":"Portland","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"RISING TIDE MITA PALE ALE 1/2 BBL","units2026":3,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE ISHMAEL COPPER ALE 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Duckfat|Portland","name":"Duckfat","city":"Portland","supervisor":"Christian Pearson","rep":"Pacy Austin","lines":[{"item":"RISING TIDE ISHMAEL COPPER ALE 1/6 BBL","units2026":5,"units2025":0,"type":"Permanent"},{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE ISHMAEL COPPER ALE 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"East Ender|Portland","name":"East Ender","city":"Portland","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":5,"units2025":0,"type":"Permanent"}]},{"id":"El Rayo- Portland|Portland","name":"El Rayo- Portland","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":2,"units2025":2,"type":"Rotating"},{"item":"FOUNDATION EPIPHANY DIPA 1/6 BBL","units2026":2,"units2025":2,"type":"Rotating"},{"item":"AUSTIN ST KOLSCH STYLE ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Fore Street|Portland","name":"Fore Street","city":"Portland","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"CUSHNOC PEASANT PILSNER 1/2 BBL","units2026":5,"units2025":3,"type":"Permanent"},{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":2,"units2025":1,"type":"Rotating"}]},{"id":"Great Lost Bear|Portland","name":"Great Lost Bear","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"BOOTHBAY THIRSTY BOTANIST 1/2 BBL","units2026":4,"units2025":0,"type":"Permanent"},{"item":"DEFINITIVE CONTEE KOLSCH 1/2 BBL","units2026":4,"units2025":4,"type":"Permanent"},{"item":"CUSHNOC GIGANTIC DAD PANTS 1/6 BBL","units2026":3,"units2025":2,"type":"Rotating"},{"item":"RISING TIDE MITA PALE ALE 1/2 BBL","units2026":3,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":2,"units2025":2,"type":"Rotating"},{"item":"AUSTIN ST SUCCINCT GERMAN %PORTER 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST WALCOTT SMOKED BROWN %1/6 BBL","units2026":2,"units2025":2,"type":"Rotating"},{"item":"BANGOR BEER CATCHPHRASE IPA 1/6 BBL","units2026":2,"units2025":2,"type":"Rotating"},{"item":"BLAZE BLAZING LOVE BLUEBERRY 1/6 BBL","units2026":2,"units2025":2,"type":"Rotating"},{"item":"CUSHNOC HARD TELLIN LAGER 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC HONEY BROWN LAGER 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE CAMP SESSION ALE 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE IPA 1/6 BBL","units2026":2,"units2025":1,"type":"Rotating"},{"item":"DEFINITIVE RED ALE 1/6 BBL","units2026":2,"units2025":1,"type":"Rotating"},{"item":"FOUNDATION LILITH %1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION RIVERTON FLYER PILS 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE DANCING DAFFODILS HELLE 1/6BBL","units2026":2,"units2025":3,"type":"Rotating"},{"item":"RISING TIDE SPINNAKER HEFE 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"WOODLAND FARMS ANTICIPATORY DIPA 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"WOODLAND FARMS PILSNER 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST PACTOLIAN PILSNER 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"AUSTIN ST PASEO WEST COAST IPA 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/2 BBL","units2026":1,"units2025":2,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/4 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BANGOR BEER DISCO SASQUATCH 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BOOTHBAY 633 PALE ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BOOTHBAY THIRSTY BOTANIST DBL 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BOOTHBAY THIRSTY BOTANIST LITE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC CHOC CHRY LAWYER UP %1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC LAWYER UP PORTER 1/6 BBL","units2026":1,"units2025":4,"type":"Rotating"},{"item":"CUSHNOC PEASANT PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE PLAIN JANE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION BERRY PINE JAM 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION EPIPHANY DIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION PROTOTYPE 12 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"HOBBS BACK ROAD BROWN ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"HOBBS HI JACK! NEIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"MOAT MOUNTAIN CZECH PILSNER 1/2 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"NOTCH FRENCH DISKO 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE MOUNTAINSIDE IPA 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"SUNDAY RIVER REDSTONE ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"WOODLAND FARMS BIG EFFIN PORTER 1/6BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Highroller Lobster|Portland","name":"Highroller Lobster","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"DEFINITIVE RED ALE 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST FLORENS IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST PASEO WEST COAST IPA 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST WALCOTT SMOKED BROWN %1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BLAZE BAILEY BOY COFFEE BROWN 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"BLAZE PERCOLATE STOUT 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC CHOC CHRY LAWYER UP %1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC CROSSTOWN IPA 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"CUSHNOC RUST BUCKET RED ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE STUFFED STOUT 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION COFFEE BURNSIDE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Holiday Inn Portland|Portland","name":"Holiday Inn Portland","city":"Portland","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Hugo'S- Eventide|Portland","name":"Hugo'S- Eventide","city":"Portland","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"RISING TIDE LEEWAY ALE 1/6 BBL","units2026":12,"units2025":0,"type":"Permanent"},{"item":"AUSTIN ST PATINA PALE ALE 1/4 BBL","units2026":6,"units2025":0,"type":"Permanent"}]},{"id":"Hugo'S- The Honey Paw|Portland","name":"Hugo'S- The Honey Paw","city":"Portland","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"GOTHAM FINGER LAKES RIESLING %19.5L KEG","units2026":2,"units2025":0,"type":"Rotating"}]},{"id":"Independent Ice Company|Portland","name":"Independent Ice Company","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"FOUNDATION EPIPHANY DIPA 1/6 BBL","units2026":4,"units2025":5,"type":"Permanent"},{"item":"DEFINITIVE CONTEE KOLSCH 1/6 BBL","units2026":3,"units2025":8,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":2,"units2025":3,"type":"Rotating"},{"item":"DEFINITIVE RED ALE 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION RIVERTON FLYER PILS 1/6 BBL","units2026":2,"units2025":2,"type":"Rotating"},{"item":"DEFINITIVE CITRUS RAINDROPS 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE CONTEE KOLSCH 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Isa Bistro|Portland","name":"Isa Bistro","city":"Portland","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"AUSTIN ST FLORENS IPA 1/6 BBL","units2026":4,"units2025":8,"type":"Permanent"},{"item":"RISING TIDE ISHMAEL COPPER ALE 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"}]},{"id":"J'S Oyster Bar|Portland","name":"J'S Oyster Bar","city":"Portland","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"AUSTIN ST LAGER 1/6 BBL","units2026":18,"units2025":0,"type":"Permanent"}]},{"id":"Jerome'S|Portland","name":"Jerome'S","city":"Portland","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"CUSHNOC GIGANTIC DAD PANTS 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE SAL'S CERVEZA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Lazzari|Portland","name":"Lazzari","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"BANGOR BEER THUNDERBOLTS IPA 1/2 BBL","units2026":8,"units2025":10,"type":"Permanent"},{"item":"CUSHNOC PEASANT PILSNER 1/2 BBL","units2026":5,"units2025":7,"type":"Permanent"},{"item":"AUSTIN ST KOLSCH STYLE ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BANGOR BEER DISCO SASQUATCH 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BOOTHBAY THIRSTY BOTANIST DBL 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC GIGANTIC DAD PANTS 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE PORTAL BLUE-RASP 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION FETCH HAZY IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Lfk|Portland","name":"Lfk","city":"Portland","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":4,"units2025":15,"type":"Permanent"},{"item":"AUSTIN ST PATINA PALE ALE 1/4 BBL","units2026":3,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC GIGANTIC DAD PANTS 1/6 BBL","units2026":2,"units2025":8,"type":"Rotating"},{"item":"CUSHNOC KRESGE KOLSCH 1/6 BBL","units2026":2,"units2025":5,"type":"Rotating"},{"item":"CUSHNOC RUST BUCKET RED ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Lil Chippy|Portland","name":"Lil Chippy","city":"Portland","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"AUSTIN ST PACTOLIAN PILSNER 1/2 BBL","units2026":3,"units2025":0,"type":"Rotating"}]},{"id":"Little Tap House-Portland|Portland","name":"Little Tap House-Portland","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/2 BBL","units2026":2,"units2025":5,"type":"Rotating"}]},{"id":"Lucky Cheetah|Portland","name":"Lucky Cheetah","city":"Portland","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"DEFINITIVE TIMELESS LAGER 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"}]},{"id":"Luke'S Lobster- Portland|Portland","name":"Luke'S Lobster- Portland","city":"Portland","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/2 BBL","units2026":4,"units2025":0,"type":"Permanent"}]},{"id":"Madrids|Portland","name":"Madrids","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"CUSHNOC KRESGE KOLSCH 1/6 BBL","units2026":5,"units2025":0,"type":"Permanent"},{"item":"CUSHNOC KRESGE KOLSCH 1/2 BBL","units2026":3,"units2025":0,"type":"Rotating"}]},{"id":"Magissa|Portland","name":"Magissa","city":"Portland","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"AUSTIN ST SUCCINCT GERMAN %PORTER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Maine Oyster Co|Portland","name":"Maine Oyster Co","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"}]},{"id":"Mami|Portland","name":"Mami","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"AUSTIN ST RALLY SESSION IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Maps Bar|Portland","name":"Maps Bar","city":"Portland","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"DE LA SENNE ZENNE 30L KEG","units2026":2,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":1,"units2025":2,"type":"Rotating"},{"item":"AUSTIN ST RALLY SESSION IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST SIX GRAIN MILK STOUT 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST WALCOTT SMOKED BROWN %1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CONISTON BLUEBIRD BITTER ALE BLUBRD 30L KEG","units2026":1,"units2025":1,"type":"Rotating"},{"item":"CONISTON OLD MAN ALE 30L KEG","units2026":1,"units2025":0,"type":"Rotating"},{"item":"NOTCH BLACK LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"WOODLAND FARMS RUBY SLIPPERS 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Marquis Lounge|Portland","name":"Marquis Lounge","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"CUSHNOC HARD TELLIN LAGER 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC HARD TELLIN LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Mash Tun|Portland","name":"Mash Tun","city":"Portland","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"AUSTIN ST PASEO WEST COAST IPA 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"CARLSON HONEY CRISP CIDER 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"NOTCH PILSNER 1/6 BBL","units2026":2,"units2025":1,"type":"Rotating"},{"item":"AUSTIN ST SIX GRAIN MILK STOUT 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BOOTHBAY KEN BROWN ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE PARTICLES NE DIPA 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"WOODLAND FARMS ROSSA SANGUE %1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Minibar|Portland","name":"Minibar","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"ATHLETIC NA RUN WILD IPA 1/4 BBL","units2026":4,"units2025":0,"type":"Permanent"},{"item":"AUSTIN ST ANODYNE IPA 1/2 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST IWD 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Mr. Tuna|Portland","name":"Mr. Tuna","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"AUSTIN ST RALLY SESSION IPA 1/6 BBL","units2026":6,"units2025":0,"type":"Permanent"}]},{"id":"Night Mares|Portland","name":"Night Mares","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"AUSTIN ST PACTOLIAN PILSNER 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC ALL SOULS IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Noble|Portland","name":"Noble","city":"Portland","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"DEFINITIVE CONTEE KOLSCH 1/6 BBL","units2026":6,"units2025":9,"type":"Permanent"},{"item":"ATHLETIC NA RUN WILD IPA 1/4 BBL","units2026":4,"units2025":0,"type":"Permanent"},{"item":"AUSTIN ST FLORENS IPA 1/6 BBL","units2026":3,"units2025":11,"type":"Rotating"},{"item":"CUSHNOC DOUBLE DAD PANTS DIPA 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION BURNSIDE BROWN 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC ALL SOULS IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC CHOC CHRY LAWYER UP %1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Nosh|Portland","name":"Nosh","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":9,"units2025":3,"type":"Permanent"},{"item":"BOOTHBAY THIRSTY BOTANIST DBL 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Novare Res Bier Cafe|Portland","name":"Novare Res Bier Cafe","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"CONISTON BLUEBIRD BITTER ALE BLUBRD 30L KEG","units2026":6,"units2025":4,"type":"Permanent"},{"item":"HOFBRAU ORIGINAL 50L KEG","units2026":6,"units2025":0,"type":"Permanent"},{"item":"GAFFEL KOLSCH 50L KEG","units2026":4,"units2025":1,"type":"Permanent"},{"item":"DE LA SENNE MEYBOOM 20L KEG","units2026":3,"units2025":0,"type":"Rotating"},{"item":"DE LA SENNE PETIT BLBA 30L","units2026":3,"units2025":2,"type":"Rotating"},{"item":"DE LA SENNE ZINNEBR 30L KEG","units2026":3,"units2025":0,"type":"Rotating"},{"item":"DIEU DU CIEL PECHE MORTEL RHUM 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"},{"item":"CONISTON OLD MAN ALE 30L KEG","units2026":2,"units2025":0,"type":"Rotating"},{"item":"DIEU DU CIEL PECHE MORTEL LECHE 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"KONIG LUDWIG WEISSBIER 50L KEG","units2026":2,"units2025":0,"type":"Rotating"},{"item":"L PET PRINCESS 30L KEG","units2026":2,"units2025":0,"type":"Rotating"},{"item":"MOOR REVIVAL ENG BITTER 30L KEG","units2026":2,"units2025":0,"type":"Rotating"},{"item":"WARSTEINER OKTOBERFEST %20L KEG","units2026":2,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST IWD 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST RALLY SESSION IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CANTILLON CUVEE 20L KEG","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CANTILLON GUEUZE 20L KEG","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CANTILLON ST LAM 20L KEG","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CANTILLON VIGN. 20L KEG","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CANTILLON ZWANZE RED 30L","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CANTILLON ZWANZE WHT 30L","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DIEU DU CIEL PECHE MORTEL 1/6 BBL","units2026":1,"units2025":3,"type":"Rotating"},{"item":"DIEU DU CIEL PECHE MORTEL BOURBON 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"NORTH COAST RASPUTIN IMP STOUT NITRO 1/2 BBL","units2026":1,"units2025":2,"type":"Rotating"},{"item":"OLD SPECKLED HEN 50L KEG","units2026":1,"units2025":1,"type":"Rotating"},{"item":"RISING TIDE MITA PALE ALE 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Ocotillo|Portland","name":"Ocotillo","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"RISING TIDE SAL'S CERVEZA 1/6 BBL","units2026":5,"units2025":0,"type":"Permanent"}]},{"id":"Oddfellahs|Portland","name":"Oddfellahs","city":"Portland","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"CUSHNOC HARD TELLIN LAGER 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Old Port Sea Grill|Portland","name":"Old Port Sea Grill","city":"Portland","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"MOAT MOUNTAIN CZECH PILSNER 1/6 BBL","units2026":7,"units2025":8,"type":"Permanent"},{"item":"MOAT MOUNTAIN SCOTTIES IPA 1/6 BBL","units2026":6,"units2025":7,"type":"Permanent"},{"item":"MOAT MOUNTAIN MISS V BLUEBERRY 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"One Longfellow Square|Portland","name":"One Longfellow Square","city":"Portland","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":4,"units2025":6,"type":"Permanent"},{"item":"CUSHNOC PEASANT PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC RUST BUCKET RED ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE CONTEE KOLSCH 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION BURNSIDE BROWN 1/6 BBL","units2026":1,"units2025":2,"type":"Rotating"},{"item":"FOUNDATION EPIPHANY DIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"NORTH COUNTRY DRY CIDER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Otto - Congress St|Portland","name":"Otto - Congress St","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"WOODLAND FARMS CZECH PILSNER 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Otto'S Pizza Read St|Portland","name":"Otto'S Pizza Read St","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"DEFINITIVE CONTEE KOLSCH 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Portland Beer Hub-On|Portland","name":"Portland Beer Hub-On","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"DEFINITIVE CONTEE KOLSCH 1/6 BBL","units2026":2,"units2025":1,"type":"Rotating"},{"item":"AUSTIN ST PACTOLIAN PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST SUCCINCT GERMAN %PORTER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE DANCING DAFFODILS HELLE 1/6BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE SPINNAKER HEFE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE ZEPHYR IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"WOODLAND FARMS BLINKY IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Portland Hunt & Alpine|Portland","name":"Portland Hunt & Alpine","city":"Portland","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"RISING TIDE ISHMAEL COPPER ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Portland Lobster Company|Portland","name":"Portland Lobster Company","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"AUSTIN ST PLC PILSNER 1/2 BBL","units2026":3,"units2025":3,"type":"Rotating"},{"item":"FOUNDATION FETCH HAZY IPA 1/2 BBL","units2026":2,"units2025":0,"type":"Rotating"}]},{"id":"Portland Pie Portland|Portland","name":"Portland Pie Portland","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":2,"units2025":2,"type":"Rotating"},{"item":"AUSTIN ST FLORENS IPA 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE PLAIN JANE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Portland Regency-Old Port|Portland","name":"Portland Regency-Old Port","city":"Portland","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"BOOTHBAY THIRSTY BOTANIST 1/2 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE PARTICLES NE DIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Press Hotel|Portland","name":"Press Hotel","city":"Portland","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"DEFINITIVE TIMELESS LAGER 1/6 BBL","units2026":5,"units2025":0,"type":"Permanent"},{"item":"FOUNDATION FETCH HAZY IPA 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC ALL SOULS IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE PUFFIN PARTY HAZY IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE ZEPHYR IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"WOODLAND FARMS BLINKY IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Ptlnd House Music|Portland","name":"Ptlnd House Music","city":"Portland","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/2 BBL","units2026":2,"units2025":2,"type":"Rotating"}]},{"id":"Racket & Fitness Center|Portland","name":"Racket & Fitness Center","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":4,"units2025":3,"type":"Permanent"},{"item":"FOUNDATION EPIPHANY DIPA 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST RALLY SESSION IPA 1/6 BBL","units2026":2,"units2025":2,"type":"Rotating"},{"item":"RISING TIDE BACK COVE PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Residence Inn|Portland","name":"Residence Inn","city":"Portland","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"}]},{"id":"Ri-Ra Irish Rest & Pub|Portland","name":"Ri-Ra Irish Rest & Pub","city":"Portland","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"CUSHNOC RUST BUCKET RED ALE 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST PACTOLIAN PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/2 BBL","units2026":1,"units2025":2,"type":"Rotating"},{"item":"RISING TIDE MITA PALE ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Roasty'S|Portland","name":"Roasty'S","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC RUST BUCKET RED ALE 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC FROM AWAY IPL 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION RIVERTON FLYER PILS 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Scales|Portland","name":"Scales","city":"Portland","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"CUSHNOC KRESGE KOLSCH 1/6 BBL","units2026":10,"units2025":8,"type":"Permanent"},{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":6,"units2025":5,"type":"Permanent"},{"item":"FOUNDATION EPIPHANY DIPA 1/6 BBL","units2026":5,"units2025":6,"type":"Permanent"},{"item":"RISING TIDE ISHMAEL COPPER ALE 1/6 BBL","units2026":5,"units2025":2,"type":"Permanent"},{"item":"CUSHNOC KRESGE KOLSCH 1/2 BBL","units2026":1,"units2025":2,"type":"Rotating"},{"item":"RISING TIDE BACK COVE PILSNER 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Shay'S Grill Pub|Portland","name":"Shay'S Grill Pub","city":"Portland","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"BELLAFINA PROSECCO 20L KEG","units2026":3,"units2025":4,"type":"Rotating"},{"item":"MASON KILLER BUNNY NEIPA 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST RALLY SESSION IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC GIGANTIC DAD PANTS 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"DEFINITIVE CONTEE KOLSCH 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"DEFINITIVE RED ALE 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"RISING TIDE MITA PALE ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"WOODLAND FARMS BLINKY IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Solo Italiano|Portland","name":"Solo Italiano","city":"Portland","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"AUSTIN ST FLORENS IPA 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"}]},{"id":"Space Gallery|Portland","name":"Space Gallery","city":"Portland","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":4,"units2025":4,"type":"Permanent"},{"item":"FOUNDATION EPIPHANY DIPA 1/6 BBL","units2026":4,"units2025":5,"type":"Permanent"}]},{"id":"Supper Club Cocktail Lnge|Portland","name":"Supper Club Cocktail Lnge","city":"Portland","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"WARSTEINER PILSNER 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Taco Escobarr|Portland","name":"Taco Escobarr","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"CUSHNOC GIGANTIC DAD PANTS 1/6 BBL","units2026":7,"units2025":2,"type":"Permanent"},{"item":"AUSTIN ST FLORENS IPA 1/6 BBL","units2026":1,"units2025":2,"type":"Rotating"},{"item":"AUSTIN ST INSTANT CRUSH 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST RALLY SESSION IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE PLAIN JANE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION EPIPHANY DIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION FETCH HAZY IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Terlingua|Portland","name":"Terlingua","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":5,"units2025":1,"type":"Permanent"},{"item":"RISING TIDE ZEPHYR IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"The Continental|Portland","name":"The Continental","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"OLD SPECKLED HEN 50L KEG","units2026":5,"units2025":2,"type":"Permanent"}]},{"id":"The End|Portland","name":"The End","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"RISING TIDE ZEPHYR IPA 1/6 BBL","units2026":7,"units2025":0,"type":"Permanent"}]},{"id":"The Flatbread Company|Portland","name":"The Flatbread Company","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/2 BBL","units2026":6,"units2025":0,"type":"Permanent"},{"item":"FOUNDATION BURNSIDE BROWN 1/2 BBL","units2026":4,"units2025":4,"type":"Permanent"}]},{"id":"The Grill Room & Bar|Portland","name":"The Grill Room & Bar","city":"Portland","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"CUSHNOC PEASANT PILSNER 1/2 BBL","units2026":5,"units2025":0,"type":"Permanent"},{"item":"AUSTIN ST PATINA PALE ALE 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":1,"units2025":4,"type":"Rotating"}]},{"id":"The Jewel Box|Portland","name":"The Jewel Box","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":3,"units2025":6,"type":"Rotating"}]},{"id":"The Kings Head|Portland","name":"The Kings Head","city":"Portland","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":21,"units2025":23,"type":"Permanent"},{"item":"AUSTIN ST INSTANT CRUSH 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"AUSTIN ST RALLY SESSION IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST SIX GRAIN MILK STOUT 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC CRIMSON COLT 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC DOUBLE DAD PANTS DIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE BEHIND NEIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE CAMP SESSION ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE CITRUS RAINDROPS 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE GOLF LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE PLAIN JANE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION BERRY PINE JAM 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION PROTOTYPE 12 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"HOBBS BACK ROAD BROWN ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"HOBBS TOUCAN HEFE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"MASON KILLER BUNNY NEIPA 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"RISING TIDE SPINNAKER HEFE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE STRIPER SEASON ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"WOODLAND FARMS DBL CHOC PB %1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"The Shop|Portland","name":"The Shop","city":"Portland","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"AUSTIN ST PACTOLIAN PILSNER 1/6 BBL","units2026":15,"units2025":16,"type":"Permanent"}]},{"id":"Thirsty Pig|Portland","name":"Thirsty Pig","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"FOUNDATION BURNSIDE BROWN 1/6 BBL","units2026":4,"units2025":2,"type":"Permanent"},{"item":"CUSHNOC KRESGE KOLSCH 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC RUST BUCKET RED ALE 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST PACTOLIAN PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"CUSHNOC FROM AWAY IPL 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC HONEY BROWN LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC PEASANT PILSNER 1/6 BBL","units2026":1,"units2025":2,"type":"Rotating"},{"item":"DEFINITIVE PILS 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE DANCING DAFFODILS HELLE 1/6BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"WOODLAND FARMS CZECH PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Three Dollar Dewey'S|Portland","name":"Three Dollar Dewey'S","city":"Portland","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"CUSHNOC KRESGE KOLSCH 1/2 BBL","units2026":2,"units2025":0,"type":"Rotating"}]},{"id":"Tipo|Portland","name":"Tipo","city":"Portland","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"RISING TIDE ZEPHYR IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Tomaso'S Canteen|Portland","name":"Tomaso'S Canteen","city":"Portland","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"AUSTIN ST IWD 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"AUSTIN ST RALLY SESSION IPA 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"}]},{"id":"Westin Portland Harborvw|Portland","name":"Westin Portland Harborvw","city":"Portland","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":7,"units2025":2,"type":"Permanent"},{"item":"DEFINITIVE CONTEE KOLSCH 1/6 BBL","units2026":7,"units2025":0,"type":"Permanent"}]},{"id":"Wilson Country Bbq|Portland","name":"Wilson Country Bbq","city":"Portland","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"BELLAFINA PROSECCO 20L KEG","units2026":7,"units2025":12,"type":"Permanent"},{"item":"ATHLETIC NA RUN WILD IPA 1/4 BBL","units2026":4,"units2025":0,"type":"Permanent"},{"item":"AUSTIN ST SIX GRAIN MILK STOUT 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC RUST BUCKET RED ALE 1/6 BBL","units2026":3,"units2025":3,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST RALLY SESSION IPA 1/6 BBL","units2026":2,"units2025":1,"type":"Rotating"},{"item":"RISING TIDE DANCING DAFFODILS HELLE 1/6BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST AFTER GLITTER FADES 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST WALCOTT SMOKED BROWN %1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"CUSHNOC PEASANT PILSNER 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC PEASANT PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE CONTEE KOLSCH 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"RISING TIDE ISHMAEL COPPER ALE 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Woodford F & B|Portland","name":"Woodford F & B","city":"Portland","supervisor":"Daniel Toolan","rep":"Dan Aceto","lines":[{"item":"FOUNDATION RIVERTON FLYER PILS 1/6 BBL","units2026":8,"units2025":6,"type":"Permanent"},{"item":"DEFINITIVE PLAIN JANE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Woof Play Eat|Portland","name":"Woof Play Eat","city":"Portland","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"CUSHNOC PEASANT PILSNER 1/6 BBL","units2026":7,"units2025":0,"type":"Permanent"},{"item":"CUSHNOC GIGANTIC DAD PANTS 1/6 BBL","units2026":4,"units2025":0,"type":"Permanent"},{"item":"FOUNDATION BURNSIDE BROWN 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Zero|Portland","name":"Zero","city":"Portland","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"FOUNDATION FETCH HAZY IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Cowbell Rock Row|Westbrook","name":"Cowbell Rock Row","city":"Westbrook","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"NORTH COUNTRY HONEY BADGER 1/6 BBL","units2026":4,"units2025":3,"type":"Permanent"},{"item":"AUSTIN ST SIX GRAIN MILK STOUT 1/6 BBL","units2026":2,"units2025":2,"type":"Rotating"},{"item":"BLAZE BLAZING LOVE BLUEBERRY 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"HOBBS BACK ROAD BROWN ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"WOODLAND FARMS ROSSA SANGUE %1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Legends Taproom|Westbrook","name":"Legends Taproom","city":"Westbrook","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"BLAZE BAYVIEW NEIPA 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST PACTOLIAN PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BANGOR BEER DISCO SASQUATCH 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"BLAZE TOASTED PORTER SMORES 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC CROSSTOWN IPA 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"CUSHNOC HARD TELLIN LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE FALLSTREAK NEIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE PARTICLES NE DIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE PLAIN JANE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE RAINDROPS BLUBRY 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE TIMELESS LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION BERRY PINE JAM 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION EPIPHANY DIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION FETCH HAZY IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"HOBBS HAPPY CAMPER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"HOBBS HOLD MY JUICE BOX DNEIPA 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"MASON CREAM ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"MASON KILLER BUNNY NEIPA 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"MOAT MOUNTAIN CZECH PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"NOTCH PILSNER 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"RISING TIDE PUFFIN PARTY HAZY IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE SAL'S CERVEZA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE ZEPHYR IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"WOODLAND FARMS BLINKY IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Lenny'S Pub|Westbrook","name":"Lenny'S Pub","city":"Westbrook","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"WOODLAND FARMS BLINKY IPA 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"}]},{"id":"Stockhouse Restaurant|Westbrook","name":"Stockhouse Restaurant","city":"Westbrook","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":8,"units2025":0,"type":"Permanent"},{"item":"CUSHNOC CHOC CHRY LAWYER UP %1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE RED ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Westbrook House Of Pizza|Westbrook","name":"Westbrook House Of Pizza","city":"Westbrook","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"DEFINITIVE TIMELESS LAGER 1/6 BBL","units2026":2,"units2025":4,"type":"Rotating"}]},{"id":"Cook'S Lobster & Alehouse|Bailey Island","name":"Cook'S Lobster & Alehouse","city":"Bailey Island","supervisor":"Daniel Toolan","rep":"Katie O","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":5,"units2025":0,"type":"Permanent"},{"item":"DEFINITIVE CONTEE KOLSCH 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"},{"item":"BOOTHBAY THIRSTY BOTANIST 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION BURNSIDE BROWN 1/2 BBL","units2026":1,"units2025":1,"type":"Rotating"}]},{"id":"Dockside Grill|Falmouth","name":"Dockside Grill","city":"Falmouth","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":4,"units2025":4,"type":"Permanent"}]},{"id":"Portland Country Club|Falmouth","name":"Portland Country Club","city":"Falmouth","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"DEFINITIVE GOLF LAGER 1/6 BBL","units2026":5,"units2025":5,"type":"Permanent"}]},{"id":"Portland Pie-Falmouth|Falmouth","name":"Portland Pie-Falmouth","city":"Falmouth","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":3,"units2025":3,"type":"Rotating"}]},{"id":"Rivalries-Falmouth|Falmouth","name":"Rivalries-Falmouth","city":"Falmouth","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"NORTH COUNTRY FIRE STARTER 1/6 BBL","units2026":7,"units2025":0,"type":"Permanent"}]},{"id":"Sicilian Table|Falmouth","name":"Sicilian Table","city":"Falmouth","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/2 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"CUSHNOC KRESGE KOLSCH 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC RUST BUCKET RED ALE 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE CONTEE KOLSCH 1/2 BBL","units2026":1,"units2025":2,"type":"Rotating"},{"item":"FOUNDATION BURNSIDE BROWN 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"The Foreside Tavern|Falmouth","name":"The Foreside Tavern","city":"Falmouth","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"FOUNDATION BURNSIDE BROWN 1/6 BBL","units2026":2,"units2025":1,"type":"Rotating"},{"item":"ATHLETIC NA RUN WILD IPA 1/4 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST PACTOLIAN PILSNER 1/6 BBL","units2026":1,"units2025":2,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC HARD TELLIN LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC PEASANT PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC RUST BUCKET RED ALE 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"DEFINITIVE PILS 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"DEFINITIVE RED ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION FETCH HAZY IPA 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"RISING TIDE MITA PALE ALE 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"}]},{"id":"The Moose|Falmouth","name":"The Moose","city":"Falmouth","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":5,"units2025":8,"type":"Permanent"}]},{"id":"Woodlands Club|Falmouth","name":"Woodlands Club","city":"Falmouth","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"RISING TIDE MITA PALE ALE 1/6 BBL","units2026":3,"units2025":1,"type":"Rotating"},{"item":"ATHLETIC NA RUN WILD IPA 1/4 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Dolphin Marine Rest|Harpswell","name":"Dolphin Marine Rest","city":"Harpswell","supervisor":"Daniel Toolan","rep":"Katie O","lines":[{"item":"AUSTIN ST PACTOLIAN PILSNER 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Rachel'S On The Green|Cumberland","name":"Rachel'S On The Green","city":"Cumberland","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"RISING TIDE MITA PALE ALE 1/2 BBL","units2026":1,"units2025":1,"type":"Rotating"}]},{"id":"Deck House Sports Tavern|Windham","name":"Deck House Sports Tavern","city":"Windham","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"RISING TIDE BACK COVE PILSNER 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE GOLF LAGER 1/6 BBL","units2026":2,"units2025":3,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC GIGANTIC DAD PANTS 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC RUST BUCKET RED ALE 1/2 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"FOUNDATION FETCH HAZY IPA 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION FETCH HAZY IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION SNOWSUIT NEIPA %1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Red City Ale House|Windham","name":"Red City Ale House","city":"Windham","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"DEFINITIVE RED ALE 1/2 BBL","units2026":3,"units2025":3,"type":"Rotating"},{"item":"DEFINITIVE RED ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Smoked Bbq & Grill|Windham","name":"Smoked Bbq & Grill","city":"Windham","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":4,"units2025":4,"type":"Permanent"}]},{"id":"Stockhouse Rest & Sandbar|Windham","name":"Stockhouse Rest & Sandbar","city":"Windham","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"AUSTIN ST ANODYNE IPA %1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC CHOC CHRY LAWYER UP %1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE RED ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"HOBBS LAKE LIFE PALE ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"MOAT MOUNTAIN BONESHAKER BROWN 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Yolked Farm To Table|Windham","name":"Yolked Farm To Table","city":"Windham","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"CUSHNOC GIGANTIC DAD PANTS 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION EPIPHANY DIPA 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"RISING TIDE ISHMAEL COPPER ALE 1/6 BBL","units2026":1,"units2025":3,"type":"Rotating"}]},{"id":"Robinhood Meeting House|Georgetown","name":"Robinhood Meeting House","city":"Georgetown","supervisor":"Daniel Toolan","rep":"Katie O","lines":[{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"The Osprey|Georgetown","name":"The Osprey","city":"Georgetown","supervisor":"Daniel Toolan","rep":"Katie O","lines":[{"item":"ALLAGASH WHITE ALE 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"DOGFISH HEAD GRATEFUL DEAD ALE 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"NARRAGANSETT LAGER 1/2 BBL","units2026":1,"units2025":1,"type":"Rotating"}]},{"id":"Bingas Wingas Yarmouth|Yarmouth","name":"Bingas Wingas Yarmouth","city":"Yarmouth","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"AUSTIN ST RALLY SESSION IPA 1/2 BBL","units2026":5,"units2025":4,"type":"Permanent"},{"item":"CUSHNOC CROSSTOWN IPA 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"},{"item":"MASON CREAM ALE 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"BLAZE BLAZING LOVE BLUEBERRY 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC GIGANTIC DAD PANTS 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Locally Sauced|Yarmouth","name":"Locally Sauced","city":"Yarmouth","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"FOUNDATION BURNSIDE BROWN 1/6 BBL","units2026":2,"units2025":2,"type":"Rotating"}]},{"id":"Pat'S Pizza  Yarmouth|Yarmouth","name":"Pat'S Pizza  Yarmouth","city":"Yarmouth","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"ATHLETIC NA RUN WILD IPA 1/4 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Rambler|Yarmouth","name":"Rambler","city":"Yarmouth","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"AUSTIN ST PASEO WEST COAST IPA 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"}]},{"id":"Royal River Grill House|Yarmouth","name":"Royal River Grill House","city":"Yarmouth","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"DEFINITIVE PARTICLES NE DIPA 1/6 BBL","units2026":7,"units2025":8,"type":"Permanent"},{"item":"CUSHNOC RUST BUCKET RED ALE 1/2 BBL","units2026":6,"units2025":0,"type":"Permanent"},{"item":"FOUNDATION BURNSIDE BROWN 1/6 BBL","units2026":6,"units2025":6,"type":"Permanent"},{"item":"AUSTIN ST SIX GRAIN MILK STOUT 1/6 BBL","units2026":4,"units2025":0,"type":"Permanent"},{"item":"FOUNDATION FETCH HAZY IPA 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"},{"item":"ATHLETIC NA RUN WILD IPA 1/4 BBL","units2026":2,"units2025":0,"type":"Rotating"}]},{"id":"Krista'S|Cornish","name":"Krista'S","city":"Cornish","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"DEFINITIVE CONTEE KOLSCH 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC RUST BUCKET RED ALE 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"FOUNDATION BURNSIDE BROWN 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION SNOWSUIT NEIPA %1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"MOAT MOUNTAIN BONESHAKER BROWN 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"MOAT MOUNTAIN CZECH PILSNER 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"MOAT MOUNTAIN HELL YES LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE ISHMAEL COPPER ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE PUFFIN PARTY HAZY IPA 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"RISING TIDE WAYPOINT COFFEE PORTER 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"RISING TIDE ZEPHYR IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"SHEEPSCOT PEMAQUID 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Sugar Shack Cafe|Cornish","name":"Sugar Shack Cafe","city":"Cornish","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"BELLAFINA PROSECCO 20L KEG","units2026":2,"units2025":1,"type":"Rotating"}]},{"id":"Vesta|N Yarmouth","name":"Vesta","city":"N Yarmouth","supervisor":"Daniel Toolan","rep":"Robyn Luongo","lines":[{"item":"AUSTIN ST FLORENS IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BLAZE BAYVIEW NEIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC PEASANT PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC RUST BUCKET RED ALE 1/6 BBL","units2026":1,"units2025":4,"type":"Rotating"}]},{"id":"Buck'S Naked Bbq|Freeport","name":"Buck'S Naked Bbq","city":"Freeport","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"CUSHNOC RUST BUCKET RED ALE 1/6 BBL","units2026":21,"units2025":4,"type":"Permanent"},{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST SIX GRAIN MILK STOUT 1/6 BBL","units2026":2,"units2025":4,"type":"Rotating"}]},{"id":"Goodfire Tasting Rm & Kit|Freeport","name":"Goodfire Tasting Rm & Kit","city":"Freeport","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"SABINE ROSE 19.5L KEG","units2026":4,"units2025":4,"type":"Permanent"}]},{"id":"Harraseeket Inn|Freeport","name":"Harraseeket Inn","city":"Freeport","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"DEFINITIVE GOLF LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"King'S Head Pub Freeport|Freeport","name":"King'S Head Pub Freeport","city":"Freeport","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"FOUNDATION BURNSIDE BROWN 1/6 BBL","units2026":6,"units2025":0,"type":"Permanent"},{"item":"AUSTIN ST PACTOLIAN PILSNER 1/2 BBL","units2026":4,"units2025":0,"type":"Permanent"},{"item":"RISING TIDE WAYPOINT COFFEE PORTER 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST SIX GRAIN MILK STOUT 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Linda Bean'S Main Kitchen|Freeport","name":"Linda Bean'S Main Kitchen","city":"Freeport","supervisor":"Christian Pearson","rep":"Mack Kawczynsk","lines":[{"item":"AUSTIN ST PACTOLIAN PILSNER 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC HARD TELLIN LAGER 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Tuscan Bistro|Freeport","name":"Tuscan Bistro","city":"Freeport","supervisor":"Daniel Toolan","rep":"Iain Cardus","lines":[{"item":"CUSHNOC RUST BUCKET RED ALE 1/6 BBL","units2026":8,"units2025":13,"type":"Permanent"},{"item":"DEFINITIVE CONTEE KOLSCH 1/6 BBL","units2026":5,"units2025":3,"type":"Permanent"},{"item":"ATHLETIC NA RUN WILD IPA 1/4 BBL","units2026":4,"units2025":0,"type":"Permanent"},{"item":"AUSTIN ST PACTOLIAN PILSNER 1/2 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"AUSTIN ST PACTOLIAN PILSNER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC RUST BUCKET RED ALE 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Jess N' Nics Pizzeria|Gray","name":"Jess N' Nics Pizzeria","city":"Gray","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":4,"units2025":6,"type":"Permanent"},{"item":"MOAT MOUNTAIN CZECH PILSNER 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE MITA PALE ALE 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION BURNSIDE BROWN 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Spring Meadow Golf|Gray","name":"Spring Meadow Golf","city":"Gray","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":1,"units2025":2,"type":"Rotating"},{"item":"DEFINITIVE GOLF LAGER 1/2 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"DEFINITIVE GOLF LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE MITA PALE ALE 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"}]},{"id":"Best Thai 2|Bath","name":"Best Thai 2","city":"Bath","supervisor":"Daniel Toolan","rep":"Katie O","lines":[{"item":"SAPPORO 1/6 BBL","units2026":5,"units2025":3,"type":"Permanent"},{"item":"ALLAGASH WHITE ALE 1/6 BBL","units2026":2,"units2025":2,"type":"Rotating"},{"item":"PEAK IPA 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"}]},{"id":"Linden & Front|Bath","name":"Linden & Front","city":"Bath","supervisor":"Daniel Toolan","rep":"Katie O","lines":[{"item":"BELLAFINA PROSECCO 20L KEG","units2026":5,"units2025":2,"type":"Permanent"},{"item":"ALLAGASH WHITE ALE 1/6 BBL","units2026":2,"units2025":1,"type":"Rotating"},{"item":"AUSTIN ST SUCCINCT GERMAN %PORTER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Longreach Kitchen|Bath","name":"Longreach Kitchen","city":"Bath","supervisor":"Daniel Toolan","rep":"Katie O","lines":[{"item":"ALLAGASH WHITE ALE 1/6 BBL","units2026":8,"units2025":4,"type":"Permanent"},{"item":"MILLER LITE 1/4 BBL SLIM","units2026":6,"units2025":6,"type":"Permanent"}]},{"id":"Bolos|Brunswick","name":"Bolos","city":"Brunswick","supervisor":"Daniel Toolan","rep":"Katie O","lines":[{"item":"AUSTIN ST RALLY SESSION IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC GIGANTIC DAD PANTS 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC HARD TELLIN LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Brunswick Golf Club|Brunswick","name":"Brunswick Golf Club","city":"Brunswick","supervisor":"Daniel Toolan","rep":"Katie O","lines":[{"item":"LABATT BLUE 1/2 BBL","units2026":8,"units2025":0,"type":"Permanent"}]},{"id":"Byrne'S Irish Pub Brnswck|Brunswick","name":"Byrne'S Irish Pub Brnswck","city":"Brunswick","supervisor":"Daniel Toolan","rep":"Katie O","lines":[{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":8,"units2025":11,"type":"Permanent"},{"item":"CUSHNOC PEASANT PILSNER 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"}]},{"id":"Pat'S Pizza Brunswick|Brunswick","name":"Pat'S Pizza Brunswick","city":"Brunswick","supervisor":"Daniel Toolan","rep":"Katie O","lines":[{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":14,"units2025":14,"type":"Permanent"}]},{"id":"Pomelia|Brunswick","name":"Pomelia","city":"Brunswick","supervisor":"Daniel Toolan","rep":"Katie O","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":5,"units2025":0,"type":"Permanent"},{"item":"CUSHNOC PEASANT PILSNER 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"}]},{"id":"Portland Pie Brunswick|Brunswick","name":"Portland Pie Brunswick","city":"Brunswick","supervisor":"Daniel Toolan","rep":"Katie O","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/2 BBL","units2026":5,"units2025":0,"type":"Permanent"},{"item":"FOUNDATION BERRY PINE JAM 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"OXBOW LUPPOLO ITALIAN PILSNER 1/2 BBL","units2026":1,"units2025":2,"type":"Rotating"}]},{"id":"Ram & Bull|Brunswick","name":"Ram & Bull","city":"Brunswick","supervisor":"Daniel Toolan","rep":"Katie O","lines":[{"item":"BELLAFINA PROSECCO 20L KEG","units2026":7,"units2025":2,"type":"Permanent"},{"item":"DRY CREEK CHENIN BLANC 19.5L KEG","units2026":5,"units2025":1,"type":"Permanent"},{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":3,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST RALLY SESSION IPA 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC HARD TELLIN LAGER 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"KIRIN ICHIBAN 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Richard'S Restaurant|Brunswick","name":"Richard'S Restaurant","city":"Brunswick","supervisor":"Daniel Toolan","rep":"Katie O","lines":[{"item":"WARSTEINER DUNKEL 1/2 BBL","units2026":2,"units2025":3,"type":"Rotating"},{"item":"WARSTEINER PILSNER 1/2 BBL","units2026":2,"units2025":3,"type":"Rotating"},{"item":"WEIHENSTEPHANER KORBIN 1/4 BBL","units2026":2,"units2025":2,"type":"Rotating"},{"item":"KONIG LUDWIG WEISSBIER 50L KEG","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Taverna Khione|Brunswick","name":"Taverna Khione","city":"Brunswick","supervisor":"Daniel Toolan","rep":"Katie O","lines":[{"item":"NOTCH FRENCH DISKO 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Taste Of Maine-Woolwich|Woolwich","name":"Taste Of Maine-Woolwich","city":"Woolwich","supervisor":"Daniel Toolan","rep":"Katie O","lines":[{"item":"ALLAGASH WHITE ALE 1/2 BBL","units2026":3,"units2025":2,"type":"Rotating"},{"item":"BOOTHBAY 633 PALE ALE 1/6 BBL","units2026":3,"units2025":3,"type":"Rotating"},{"item":"SAM ADAMS SUMMER ALE 1/2 BBL","units2026":2,"units2025":2,"type":"Rotating"}]},{"id":"Sea Dog Ventures Topsham|Topsham","name":"Sea Dog Ventures Topsham","city":"Topsham","supervisor":"Daniel Toolan","rep":"Katie O","lines":[{"item":"BLUE LOBSTER FRIZZ WHT 20L","units2026":5,"units2025":7,"type":"Permanent"}]},{"id":"Wild Duck Rest & Pub|Topsham","name":"Wild Duck Rest & Pub","city":"Topsham","supervisor":"Daniel Toolan","rep":"Katie O","lines":[{"item":"ALLAGASH WHITE ALE 1/6 BBL","units2026":5,"units2025":0,"type":"Permanent"},{"item":"MILLER LITE 1/4 BBL SLIM","units2026":4,"units2025":0,"type":"Permanent"},{"item":"GUINNESS DRAUGHT STOUT 1/6 BBL SLIM","units2026":3,"units2025":0,"type":"Rotating"}]},{"id":"Sportsman Kitchen & Keg|E Sebago","name":"Sportsman Kitchen & Keg","city":"E Sebago","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"AUSTIN ST SIX GRAIN MILK STOUT 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BOOTHBAY LOBSTER BAKE LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC RUST BUCKET RED ALE 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"DEFINITIVE PLAIN JANE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION BERRY PINE JAM 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION EPIPHANY DIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Point Sebago- 19Th Hole|Casco","name":"Point Sebago- 19Th Hole","city":"Casco","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"DEFINITIVE GOLF LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Captain Jacks @ Naples|Naples","name":"Captain Jacks @ Naples","city":"Naples","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":3,"units2025":4,"type":"Rotating"},{"item":"CUSHNOC LAWYER UP PORTER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC PEASANT PILSNER 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"}]},{"id":"Gary'S Olde Towne Tavern|Naples","name":"Gary'S Olde Towne Tavern","city":"Naples","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"DEFINITIVE PILS 1/6 BBL","units2026":4,"units2025":0,"type":"Permanent"},{"item":"SUNDAY RIVER BLACK BEAR PORTER 1/6 BBL","units2026":3,"units2025":5,"type":"Rotating"},{"item":"BOOTHBAY THIRSTY BOTANIST 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"302 West Smokehouse|Fryeburg","name":"302 West Smokehouse","city":"Fryeburg","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"MOAT MOUNTAIN BONESHAKER BROWN 1/6 BBL","units2026":6,"units2025":0,"type":"Permanent"},{"item":"MOAT MOUNTAIN MISS V BLUEBERRY 1/6 BBL","units2026":5,"units2025":0,"type":"Permanent"}]},{"id":"Breakroom 248 -Bridgton|Bridgton","name":"Breakroom 248 -Bridgton","city":"Bridgton","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":12,"units2025":12,"type":"Permanent"},{"item":"RISING TIDE MITA PALE ALE 1/6 BBL","units2026":2,"units2025":0,"type":"Rotating"}]},{"id":"Bridgton House Of Pizza|Bridgton","name":"Bridgton House Of Pizza","city":"Bridgton","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":5,"units2025":4,"type":"Permanent"},{"item":"DEFINITIVE PARTICLES NE DIPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Campfire Grille|Bridgton","name":"Campfire Grille","city":"Bridgton","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"RICKER HILL CIDER MAC 1/2 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Little Mtn Store-On|Bridgton","name":"Little Mtn Store-On","city":"Bridgton","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"MOAT MOUNTAIN CZECH PILSNER 1/2 BBL","units2026":2,"units2025":0,"type":"Rotating"},{"item":"AUSTIN ST SIX GRAIN MILK STOUT 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"BOOTHBAY THIRSTY BOTANIST 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Pondicherry House|Bridgton","name":"Pondicherry House","city":"Bridgton","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"DEFINITIVE IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Queen'S Head Pub|Bridgton","name":"Queen'S Head Pub","city":"Bridgton","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"AUSTIN ST PATINA PALE ALE 1/6 BBL","units2026":3,"units2025":5,"type":"Rotating"},{"item":"BLAZE RED CLIFF AMBER ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC CHOC CHRY LAWYER UP %1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"CUSHNOC MIGHTY QUINN SESSN IPA 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"DEFINITIVE CONTEE KOLSCH 1/6 BBL","units2026":1,"units2025":2,"type":"Rotating"},{"item":"DEFINITIVE IPA 1/6 BBL","units2026":1,"units2025":1,"type":"Rotating"},{"item":"DEFINITIVE PLAIN JANE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"FOUNDATION SNOWSUIT NEIPA %1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE MITA PALE ALE 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"},{"item":"RISING TIDE WAYPOINT COFFEE PORTER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]},{"id":"Standard Gastropub|Bridgton","name":"Standard Gastropub","city":"Bridgton","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"DRY CREEK CHENIN BLANC 19.5L KEG","units2026":2,"units2025":1,"type":"Rotating"}]},{"id":"Millie'S On Main|Harrison","name":"Millie'S On Main","city":"Harrison","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"ATHLETIC NA RUN WILD IPA 1/4 BBL","units2026":5,"units2025":0,"type":"Permanent"},{"item":"BELLAFINA PROSECCO 20L KEG","units2026":2,"units2025":0,"type":"Rotating"}]},{"id":"Olde Mill Tavern|Harrison","name":"Olde Mill Tavern","city":"Harrison","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"BOOTHBAY THIRSTY BOTANIST 1/2 BBL","units2026":2,"units2025":3,"type":"Rotating"}]},{"id":"Bear Mountain Inn|Waterford","name":"Bear Mountain Inn","city":"Waterford","supervisor":"Christian Pearson","rep":"Erik Eliason","lines":[{"item":"SAM ADAMS COLD SNAP %1/6 BBL","units2026":2,"units2025":4,"type":"Rotating"},{"item":"BAXTER STAYCATION LAGER 1/6 BBL","units2026":1,"units2025":0,"type":"Rotating"}]}]};


// Storage helpers
const SHARED = true; // team-wide visible

// Race a promise against a timeout so a hung storage call never freezes the app
function withTimeout(promise, ms, fallback) {
  return Promise.race([
    promise,
    new Promise(resolve => setTimeout(() => resolve(fallback), ms))
  ]);
}

async function safeGet(key) {
  if (typeof window === 'undefined' || !window.storage || typeof window.storage.get !== 'function') {
    return null;
  }
  try {
    const r = await withTimeout(window.storage.get(key, SHARED), 2500, null);
    if (!r || !r.value) return null;
    return JSON.parse(r.value);
  } catch { return null; }
}
async function safeSet(key, value) {
  if (typeof window === 'undefined' || !window.storage || typeof window.storage.set !== 'function') {
    return false;
  }
  try {
    await withTimeout(window.storage.set(key, JSON.stringify(value), SHARED), 2500, null);
    return true;
  } catch { return false; }
}

// Current user (in production this would come from auth)
// Email addresses are placeholders — replace with actual @pinestatebev.com or @k1ms addresses
const USERS = [
  { id: 'dan_toolan', name: 'Dan Toolan', role: 'manager', email: 'dtoolan@pinestatebev.com' },
  { id: 'matt_mehigan', name: 'Matt Mehigan', role: 'tech_rep', email: 'mmehigan@pinestatebev.com' },
  { id: 'iain_cardus', name: 'Iain Cardus', role: 'sales_rep', email: 'icardus@pinestatebev.com' },
  { id: 'robyn_luongo', name: 'Robyn Luongo', role: 'sales_rep', email: 'rluongo@pinestatebev.com' },
  { id: 'cait_yee', name: 'Caitlin Yee', role: 'sales_rep', email: 'cyee@pinestatebev.com' },
  { id: 'katie_o', name: "Katie O'Sullivan", role: 'sales_rep', email: 'kosullivan@pinestatebev.com' },
  { id: 'dan_aceto', name: 'Dan Aceto', role: 'sales_rep', email: 'daceto@pinestatebev.com' },
  { id: 'erik_eliason', name: 'Erik Eliason', role: 'sales_rep', email: 'eeliason@pinestatebev.com' },
  { id: 'pacy_austin', name: 'Pacy Austin', role: 'sales_rep', email: 'paustin@pinestatebev.com' },
  { id: 'mack_k', name: 'Mack Kawczynsk', role: 'sales_rep', email: 'mkawczynsk@pinestatebev.com' },
  { id: 'christian_pearson', name: 'Christian Pearson', role: 'manager', email: 'cpearson@pinestatebev.com' },
];

// Look up a rep's email by their full name (as stored on the account)
const repEmailByName = (name) => {
  if (!name) return null;
  const u = USERS.find(u => u.name.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(u.name.toLowerCase()));
  return u?.email || null;
};
const dmEmailByName = (name) => {
  if (!name) return null;
  // Supervisors as listed in spreadsheet are "Daniel Toolan" / "Christian Pearson"
  if (/toolan/i.test(name)) return 'dtoolan@pinestatebev.com';
  if (/pearson/i.test(name)) return 'cpearson@pinestatebev.com';
  return null;
};

const fmtDate = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};
const fmtDateTime = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
};
const daysSince = (iso) => {
  if (!iso) return null;
  return Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
};

// Brand extraction — most beer/wine line items follow BRAND PRODUCT SIZE.
// Curated lists for multi-word brand names so we don't end up with "AUSTIN" + "AUSTIN ST".
const KNOWN_TWO_WORD_BRANDS = new Set([
  'AUSTIN ST', 'BANGOR BEER', 'BLACK BEAR', 'BLUE LOBSTER',
  'DOGFISH HEAD', 'DRY CREEK', 'GOOSE ISLAND', 'IRON HILL',
  'J VINEYARDS', 'KINGS COUNTY', 'LEFT FIELD', 'LION BRIDGE',
  'LITTLE BEAST', 'LONE PINE', 'LONG TRAIL', 'LOST NATION',
  'MAINE BEER', 'MARK WEST', 'MAST LANDING', 'MOAT MOUNTAIN',
  'NEW ENGLAND', 'NIGHT SHIFT', 'NONESUCH RIVER', 'NORTH COAST',
  'NORTH COUNTRY', 'PEAK ORGANIC', 'RICKER HILL', 'RISING TIDE',
  'ROCK ART', 'SAM ADAMS', 'SUNDAY RIVER', 'THREE TIDES',
  'TWO ROADS', 'WOLF METALLIC', 'WOODLAND FARMS', 'YORK BEACH',
  'WILLIAM HILL', 'LA FREYNELL', 'OLD SPECKLED',
]);
const KNOWN_THREE_WORD_BRANDS = new Set([
  'DE LA SENNE', 'DIEU DU CIEL',
]);

function extractBrand(item) {
  if (!item) return '';
  const clean = item.replace(/^%/, '').trim();
  const words = clean.split(/\s+/);
  if (words.length >= 3) {
    const three = words.slice(0, 3).join(' ');
    if (KNOWN_THREE_WORD_BRANDS.has(three)) return three;
  }
  if (words.length >= 2) {
    const two = words.slice(0, 2).join(' ');
    if (KNOWN_TWO_WORD_BRANDS.has(two)) return two;
  }
  return words[0];
}

export default function DraftLinesApp() {
  const [currentUser, setCurrentUser] = useState(USERS[0]);
  const [accounts, setAccounts] = useState([]);
  const [cleanings, setCleanings] = useState({});
  const [workOrders, setWorkOrders] = useState([]);
  const [view, setView] = useState('cities'); // cities | account | brands | workorders | report
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [expandedCities, setExpandedCities] = useState(new Set());
  const [search, setSearch] = useState('');
  const [filterSupervisor, setFilterSupervisor] = useState('all');
  const [completeModal, setCompleteModal] = useState(null); // { accountId, workOrderId?, preset? }
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  // Load data — resilient to storage failures or hangs.
  // We show seed data immediately and try to enhance with stored data in the background.
  useEffect(() => {
    let cancelled = false;

    // Failsafe: never let loading screen show for more than 3 seconds.
    const failsafe = setTimeout(() => {
      if (!cancelled) {
        setAccounts(prev => prev.length ? prev : SEED_DATA.accounts);
        setLoading(false);
      }
    }, 3000);

    (async () => {
      // Set seed data immediately so the app is usable even if storage is unavailable
      setAccounts(SEED_DATA.accounts);
      setLoading(false);
      clearTimeout(failsafe);

      // Then try to load any saved state on top — these are wrapped so failures don't crash
      try {
        const [storedAccounts, storedCleanings, storedWO] = await Promise.all([
          safeGet('accounts:v1'),
          safeGet('cleanings:v1'),
          safeGet('workorders:v1'),
        ]);
        if (cancelled) return;
        if (storedAccounts && Array.isArray(storedAccounts) && storedAccounts.length > 0) {
          setAccounts(storedAccounts);
        } else {
          // First time anyone has opened this — seed the shared store
          safeSet('accounts:v1', SEED_DATA.accounts);
        }
        if (storedCleanings) setCleanings(storedCleanings);
        if (storedWO) setWorkOrders(storedWO);
      } catch (e) {
        // Already running on seed data, so nothing more to do
      }
    })();

    return () => { cancelled = true; clearTimeout(failsafe); };
  }, []);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2800);
  };

  const persistAccounts = async (next) => {
    setAccounts(next);
    await safeSet('accounts:v1', next);
  };
  const persistCleanings = async (next) => {
    setCleanings(next);
    await safeSet('cleanings:v1', next);
  };
  const persistWorkOrders = async (next) => {
    setWorkOrders(next);
    await safeSet('workorders:v1', next);
  };

  // Mark cleaned by Matt — now accepts service details from the modal
  const completeService = async ({ accountId, serviceType, serviceNotes, workOrderId }) => {
    const now = new Date().toISOString();
    const account = accounts.find(a => a.id === accountId);
    const cleaningEntry = {
      date: now,
      tech: currentUser.name,
      id: crypto.randomUUID(),
      serviceType,
      serviceNotes,
      fromWorkOrder: workOrderId || undefined,
    };
    const nextCleanings = {
      ...cleanings,
      [accountId]: [cleaningEntry, ...(cleanings[accountId] || [])]
    };
    await persistCleanings(nextCleanings);

    // Close any pending/approved work orders for this account (or the specific one)
    const updatedWO = workOrders.map(w => {
      if (workOrderId) {
        return w.id === workOrderId
          ? { ...w, status: 'completed', completedAt: now, completedBy: currentUser.name, serviceType, serviceNotes }
          : w;
      }
      return w.accountId === accountId && (w.status === 'approved' || w.status === 'pending')
        ? { ...w, status: 'completed', completedAt: now, completedBy: currentUser.name, serviceType, serviceNotes }
        : w;
    });
    if (JSON.stringify(updatedWO) !== JSON.stringify(workOrders)) {
      await persistWorkOrders(updatedWO);
    }
    showToast(`Service logged at ${account?.name}`);
    return { account, cleaningEntry };
  };

  // Cities aggregated, in south-to-north order
  const cityGroups = useMemo(() => {
    const map = {};
    accounts.forEach(a => {
      if (filterSupervisor !== 'all' && a.supervisor !== filterSupervisor) return;
      if (!map[a.city]) map[a.city] = [];
      map[a.city].push(a);
    });
    const term = search.toLowerCase().trim();
    return SEED_DATA.cities_order
      .filter(c => map[c])
      .map(c => ({
        city: c,
        accounts: map[c].filter(a =>
          !term ||
          a.name.toLowerCase().includes(term) ||
          a.city.toLowerCase().includes(term) ||
          (a.rep || '').toLowerCase().includes(term)
        )
      }))
      .filter(g => g.accounts.length > 0);
  }, [accounts, filterSupervisor, search]);

  const pendingCount = workOrders.filter(w => w.status === 'pending').length;
  const approvedCount = workOrders.filter(w => w.status === 'approved').length;

  if (loading) {
    return (
      <div style={styles.app}>
        <div style={styles.loading}>
          <Beer size={48} style={{ color: 'var(--copper)', animation: 'pulse 1.5s infinite' }} />
          <div style={{ marginTop: 16, fontFamily: 'var(--font-display)', letterSpacing: '0.1em' }}>LOADING DRAFT BOOK</div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.app}>
      <style>{globalCSS}</style>

      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.brand}>
            <div style={styles.brandMark}>
              <Beer size={22} strokeWidth={2.2} />
            </div>
            <div>
              <div style={styles.brandTitle}>TEAM TOOLAN</div>
              <div style={styles.brandSub}>Draft Lines · Southern Maine</div>
            </div>
          </div>

          <select
            value={currentUser.id}
            onChange={e => setCurrentUser(USERS.find(u => u.id === e.target.value))}
            style={styles.userSelect}
          >
            {USERS.map(u => (
              <option key={u.id} value={u.id}>{u.name} · {u.role.replace('_', ' ')}</option>
            ))}
          </select>
        </div>

        {/* Tabs */}
        <nav style={styles.tabs}>
          <button
            onClick={() => { setView('cities'); setSelectedAccount(null); }}
            style={{ ...styles.tab, ...(view === 'cities' || view === 'account' ? styles.tabActive : {}) }}
          >
            <MapPin size={14} /> Accounts
          </button>
          <button
            onClick={() => setView('brands')}
            style={{ ...styles.tab, ...(view === 'brands' ? styles.tabActive : {}) }}
          >
            <Tag size={14} /> Brands
          </button>
          <button
            onClick={() => setView('workorders')}
            style={{ ...styles.tab, ...(view === 'workorders' ? styles.tabActive : {}) }}
          >
            <ClipboardList size={14} /> Work Orders
            {pendingCount > 0 && <span style={styles.tabBadge}>{pendingCount}</span>}
          </button>
          <button
            onClick={() => setView('report')}
            style={{ ...styles.tab, ...(view === 'report' ? styles.tabActive : {}) }}
          >
            <FileDown size={14} /> Report
          </button>
        </nav>
      </header>

      <main style={styles.main}>
        {view === 'cities' && (
          <CitiesView
            cityGroups={cityGroups}
            expandedCities={expandedCities}
            setExpandedCities={setExpandedCities}
            search={search}
            setSearch={setSearch}
            filterSupervisor={filterSupervisor}
            setFilterSupervisor={setFilterSupervisor}
            cleanings={cleanings}
            workOrders={workOrders}
            onSelectAccount={(a) => { setSelectedAccount(a); setView('account'); }}
          />
        )}

        {view === 'account' && selectedAccount && (
          <AccountView
            account={accounts.find(a => a.id === selectedAccount.id) || selectedAccount}
            cleanings={cleanings[selectedAccount.id] || []}
            workOrders={workOrders.filter(w => w.accountId === selectedAccount.id)}
            currentUser={currentUser}
            onBack={() => setView('cities')}
            onMarkCleaned={() => setCompleteModal({ accountId: selectedAccount.id })}
            onUpdateLines={async (lines) => {
              const next = accounts.map(a => a.id === selectedAccount.id ? { ...a, lines } : a);
              await persistAccounts(next);
              showToast('Lines updated');
            }}
            onUpdateDetails={async (details) => {
              const next = accounts.map(a => a.id === selectedAccount.id ? {
                ...a,
                details: { ...details, updatedAt: new Date().toISOString(), updatedBy: currentUser.name }
              } : a);
              await persistAccounts(next);
              showToast('Account details saved');
            }}
            onCreateWorkOrder={async (note, priority) => {
              const wo = {
                id: crypto.randomUUID(),
                accountId: selectedAccount.id,
                accountName: selectedAccount.name,
                city: selectedAccount.city,
                requestedBy: currentUser.name,
                requestedById: currentUser.id,
                requestedAt: new Date().toISOString(),
                note,
                priority,
                status: 'pending'
              };
              await persistWorkOrders([wo, ...workOrders]);
              showToast('Work order submitted for approval');
            }}
          />
        )}

        {view === 'workorders' && (
          <WorkOrdersView
            workOrders={workOrders}
            currentUser={currentUser}
            cleanings={cleanings}
            onApprove={async (id) => {
              const next = workOrders.map(w => w.id === id ? { ...w, status: 'approved', approvedBy: currentUser.name, approvedAt: new Date().toISOString() } : w);
              await persistWorkOrders(next);
              showToast('Work order approved');
            }}
            onDecline={async (id, reason) => {
              const next = workOrders.map(w => w.id === id ? { ...w, status: 'declined', declinedBy: currentUser.name, declinedAt: new Date().toISOString(), declineReason: reason } : w);
              await persistWorkOrders(next);
              showToast('Work order declined');
            }}
            onComplete={(id) => {
              const wo = workOrders.find(w => w.id === id);
              if (!wo) return;
              setCompleteModal({
                accountId: wo.accountId,
                workOrderId: id,
                preset: { serviceType: 'cleaning', serviceNotes: wo.note }
              });
            }}
          />
        )}

        {view === 'brands' && (
          <BrandsView
            accounts={accounts}
            cleanings={cleanings}
            onSelectAccount={(a) => { setSelectedAccount(a); setView('account'); }}
          />
        )}

        {view === 'report' && (
          <DailyReportView cleanings={cleanings} accounts={accounts} workOrders={workOrders} />
        )}
      </main>

      {toast && (
        <div style={{ ...styles.toast, ...(toast.type === 'error' ? styles.toastError : {}) }}>
          {toast.type === 'error' ? <AlertCircle size={16}/> : <CheckCircle2 size={16}/>}
          {toast.msg}
        </div>
      )}

      {completeModal && (
        <CompleteServiceModal
          account={accounts.find(a => a.id === completeModal.accountId)}
          workOrder={completeModal.workOrderId ? workOrders.find(w => w.id === completeModal.workOrderId) : null}
          preset={completeModal.preset}
          currentUser={currentUser}
          onClose={() => setCompleteModal(null)}
          onComplete={async (serviceData) => {
            const { account, cleaningEntry } = await completeService({
              accountId: completeModal.accountId,
              workOrderId: completeModal.workOrderId,
              ...serviceData,
            });
            setCompleteModal(null);
            return { account, cleaningEntry };
          }}
        />
      )}
    </div>
  );
}

// =========================================================================
function CitiesView({ cityGroups, expandedCities, setExpandedCities, search, setSearch, filterSupervisor, setFilterSupervisor, cleanings, workOrders, onSelectAccount }) {
  const toggleCity = (city) => {
    const n = new Set(expandedCities);
    if (n.has(city)) n.delete(city); else n.add(city);
    setExpandedCities(n);
  };
  const expandAll = () => setExpandedCities(new Set(cityGroups.map(g => g.city)));
  const collapseAll = () => setExpandedCities(new Set());

  return (
    <div>
      <div style={styles.toolbar}>
        <div style={styles.searchWrap}>
          <Search size={15} style={styles.searchIcon} />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search account, city, rep…"
            style={styles.search}
          />
        </div>
        <select value={filterSupervisor} onChange={e => setFilterSupervisor(e.target.value)} style={styles.filter}>
          <option value="all">All supervisors</option>
          <option value="Daniel Toolan">Daniel Toolan</option>
          <option value="Christian Pearson">Christian Pearson</option>
        </select>
      </div>

      <div style={styles.expandRow}>
        <span style={styles.routeLabel}>SOUTH → NORTH</span>
        <div>
          <button onClick={expandAll} style={styles.linkBtn}>Expand all</button>
          <span style={{ opacity: 0.4, margin: '0 8px' }}>·</span>
          <button onClick={collapseAll} style={styles.linkBtn}>Collapse</button>
        </div>
      </div>

      {cityGroups.length === 0 && (
        <div style={styles.empty}>No accounts match your filters.</div>
      )}

      {cityGroups.map(({ city, accounts }) => {
        const expanded = expandedCities.has(city);
        const totalLines = accounts.reduce((s, a) => s + a.lines.length, 0);
        return (
          <section key={city} style={styles.cityCard}>
            <button onClick={() => toggleCity(city)} style={styles.cityHeader}>
              <div style={styles.cityLeft}>
                {expanded ? <ChevronDown size={18}/> : <ChevronRight size={18}/>}
                <span style={styles.cityName}>{city}</span>
              </div>
              <div style={styles.cityMeta}>
                <span style={styles.metaPill}>{accounts.length} {accounts.length === 1 ? 'acct' : 'accts'}</span>
                <span style={styles.metaPill}>{totalLines} lines</span>
              </div>
            </button>

            {expanded && (
              <ul style={styles.acctList}>
                {accounts.map(acc => {
                  const lastCleaning = cleanings[acc.id]?.[0];
                  const days = daysSince(lastCleaning?.date);
                  const woCount = workOrders.filter(w => w.accountId === acc.id && (w.status === 'pending' || w.status === 'approved')).length;
                  const perm = acc.lines.filter(l => l.type === 'Permanent').length;
                  const rot = acc.lines.filter(l => l.type === 'Rotating').length;
                  const d = acc.details || {};
                  const hasDetails = !!(d.phone || d.email || d.gmName || d.notes || (d.hours && Object.values(d.hours).some(v => v)));
                  return (
                    <li key={acc.id}>
                      <button onClick={() => onSelectAccount(acc)} style={styles.acctRow}>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={styles.acctName}>
                            {acc.name}
                            {!hasDetails && <span style={styles.noDetailsDot} title="No account details filled in" />}
                          </div>
                          <div style={styles.acctSub}>
                            {acc.rep} · {perm}P / {rot}R
                          </div>
                        </div>
                        <div style={styles.acctRight}>
                          {woCount > 0 && (
                            <span style={styles.woBadge}>
                              <ClipboardList size={11}/> {woCount}
                            </span>
                          )}
                          {lastCleaning ? (
                            <span style={{
                              ...styles.cleanBadge,
                              ...(days > 60 ? styles.cleanBadgeStale : days > 30 ? styles.cleanBadgeWarn : styles.cleanBadgeOk)
                            }}>
                              <Droplets size={11}/> {days}d
                            </span>
                          ) : (
                            <span style={{...styles.cleanBadge, ...styles.cleanBadgeNone}}>
                              <Droplets size={11}/> —
                            </span>
                          )}
                          <ChevronRight size={16} style={{ opacity: 0.4 }}/>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}

// =========================================================================
function AccountView({ account, cleanings, workOrders, currentUser, onBack, onMarkCleaned, onUpdateLines, onUpdateDetails, onCreateWorkOrder }) {
  const [editing, setEditing] = useState(false);
  const [lines, setLines] = useState(account.lines);
  const [woOpen, setWoOpen] = useState(false);
  const [woNote, setWoNote] = useState('');
  const [woPriority, setWoPriority] = useState('normal');
  const [editingDetails, setEditingDetails] = useState(false);
  const [details, setDetails] = useState(account.details || {});
  const [addingLine, setAddingLine] = useState(false);

  useEffect(() => { setLines(account.lines); }, [account.id]);
  useEffect(() => { setDetails(account.details || {}); }, [account.id]);

  const lastClean = cleanings[0];
  const days = daysSince(lastClean?.date);
  const pendingWO = workOrders.find(w => w.status === 'pending');
  const approvedWO = workOrders.find(w => w.status === 'approved');

  const canMarkCleaned = currentUser.role === 'tech_rep' || currentUser.role === 'manager';
  const canRequest = currentUser.role === 'sales_rep' || currentUser.role === 'manager';

  const updateLine = (idx, field, val) => {
    const next = [...lines];
    next[idx] = { ...next[idx], [field]: val };
    setLines(next);
  };
  const addLine = () => setLines([...lines, { item: '', units2026: 0, units2025: 0, type: 'Rotating' }]);
  const removeLine = (idx) => setLines(lines.filter((_, i) => i !== idx));
  const saveLines = () => {
    onUpdateLines(lines.filter(l => l.item.trim()));
    setEditing(false);
  };

  return (
    <div>
      <button onClick={onBack} style={styles.backBtn}>← Back to accounts</button>

      <div style={styles.acctHeaderCard}>
        <div style={{ marginBottom: 12 }}>
          <div style={styles.acctCity}><MapPin size={12}/> {account.city}</div>
          <h1 style={styles.acctTitle}>{account.name}</h1>
          <div style={styles.acctRepLine}>
            <span>Rep: <strong>{account.rep}</strong></span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>Supervisor: {account.supervisor}</span>
          </div>
        </div>

        {/* Cleaning status banner */}
        <div style={{
          ...styles.cleanBanner,
          ...(days === null ? styles.bannerNone : days > 60 ? styles.bannerStale : days > 30 ? styles.bannerWarn : styles.bannerOk)
        }}>
          <Droplets size={18}/>
          <div style={{ flex: 1 }}>
            {lastClean ? (
              <>
                <div style={{ fontWeight: 600 }}>
                  Last cleaned {days} day{days === 1 ? '' : 's'} ago
                </div>
                <div style={{ fontSize: 12, opacity: 0.85 }}>
                  {fmtDateTime(lastClean.date)} · by {lastClean.tech}
                </div>
              </>
            ) : (
              <div style={{ fontWeight: 600 }}>No cleaning logged yet</div>
            )}
          </div>
        </div>

        {/* Action buttons */}
        <div style={styles.actionRow}>
          {canMarkCleaned && (
            <button onClick={onMarkCleaned} style={styles.primaryBtn}>
              <Check size={16}/> Complete Service
            </button>
          )}
          {canRequest && !pendingWO && !approvedWO && (
            <button onClick={() => setWoOpen(true)} style={styles.secondaryBtn}>
              <Plus size={16}/> Request Cleaning
            </button>
          )}
          {pendingWO && (
            <div style={styles.statusChipPending}>
              <Clock size={14}/> Cleaning request pending approval
            </div>
          )}
          {approvedWO && !pendingWO && (
            <div style={styles.statusChipApproved}>
              <CheckCircle2 size={14}/> Approved · awaiting tech visit
            </div>
          )}
        </div>

        {woOpen && (
          <div style={styles.woForm}>
            <div style={styles.woFormTitle}>Request Line Cleaning</div>
            <textarea
              value={woNote}
              onChange={e => setWoNote(e.target.value)}
              placeholder="What's the reason? (e.g. tap pouring slow, off flavor on the IPA line, line installed 3 months ago…)"
              style={styles.textarea}
              rows={3}
            />
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              {['normal', 'urgent'].map(p => (
                <button
                  key={p}
                  onClick={() => setWoPriority(p)}
                  style={{
                    ...styles.priorityBtn,
                    ...(woPriority === p ? (p === 'urgent' ? styles.priorityUrgentActive : styles.priorityNormalActive) : {})
                  }}
                >
                  {p === 'urgent' ? '🔥 Urgent' : 'Normal'}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 12, justifyContent: 'flex-end' }}>
              <button onClick={() => { setWoOpen(false); setWoNote(''); setWoPriority('normal'); }} style={styles.ghostBtn}>Cancel</button>
              <button
                onClick={() => {
                  if (!woNote.trim()) return;
                  onCreateWorkOrder(woNote.trim(), woPriority);
                  setWoOpen(false); setWoNote(''); setWoPriority('normal');
                }}
                disabled={!woNote.trim()}
                style={{ ...styles.primaryBtn, opacity: woNote.trim() ? 1 : 0.4 }}
              >
                Submit for Approval
              </button>
            </div>
            <div style={styles.woFormHint}>
              Goes to Dan Toolan for approval to avoid over-requesting cleanings.
            </div>
          </div>
        )}
      </div>

      {/* Account Details */}
      <div style={styles.sectionCard}>
        <div style={styles.sectionHead}>
          <h2 style={styles.sectionTitle}>Account Details</h2>
          {!editingDetails ? (
            <button onClick={() => setEditingDetails(true)} style={styles.editBtn}>
              <Edit3 size={13}/> Edit
            </button>
          ) : (
            <div style={{ display: 'flex', gap: 6 }}>
              <button onClick={() => { setDetails(account.details || {}); setEditingDetails(false); }} style={styles.ghostBtn}>Cancel</button>
              <button onClick={() => { onUpdateDetails(details); setEditingDetails(false); }} style={styles.primaryBtn}><Save size={13}/> Save</button>
            </div>
          )}
        </div>

        {!editingDetails ? (
          <DetailsDisplay details={details} />
        ) : (
          <DetailsEditor details={details} setDetails={setDetails} />
        )}
      </div>

      {/* Draft Lines */}
      <div style={styles.sectionCard}>
        <div style={styles.sectionHead}>
          <h2 style={styles.sectionTitle}>Draft Lines <span style={styles.lineCount}>({lines.length})</span></h2>
          {!editing ? (
            <div style={{ display: 'flex', gap: 6 }}>
              <button onClick={() => setAddingLine(true)} style={styles.addInlineBtn}>
                <Plus size={13}/> Add
              </button>
              <button onClick={() => setEditing(true)} style={styles.editBtn}>
                <Edit3 size={13}/> Edit
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: 6 }}>
              <button onClick={() => { setLines(account.lines); setEditing(false); }} style={styles.ghostBtn}>Cancel</button>
              <button onClick={saveLines} style={styles.primaryBtn}><Save size={13}/> Save</button>
            </div>
          )}
        </div>

        <div style={styles.linesTable}>
          {lines.map((line, idx) => (
            <div key={idx} style={{ ...styles.lineRow, ...(line.type === 'Permanent' ? styles.lineRowPerm : styles.lineRowRot) }}>
              {editing ? (
                <>
                  <input
                    type="text"
                    value={line.item}
                    onChange={e => updateLine(idx, 'item', e.target.value)}
                    style={styles.lineInput}
                    placeholder="Brand + size (e.g. ALLAGASH WHITE 1/6 BBL)"
                  />
                  <select
                    value={line.type}
                    onChange={e => updateLine(idx, 'type', e.target.value)}
                    style={styles.lineSelect}
                  >
                    <option value="Permanent">Permanent</option>
                    <option value="Rotating">Rotating</option>
                  </select>
                  <button onClick={() => removeLine(idx)} style={styles.removeBtn} title="Remove line">
                    <Trash2 size={13}/>
                  </button>
                </>
              ) : (
                <>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={styles.lineItem}>{line.item}</div>
                    <div style={styles.lineStats}>
                      {line.units2026} units YTD · {line.units2025} LY
                    </div>
                  </div>
                  <span style={line.type === 'Permanent' ? styles.permTag : styles.rotTag}>
                    {line.type === 'Permanent' ? 'PERM' : 'ROT'}
                  </span>
                </>
              )}
            </div>
          ))}
          {editing && (
            <button onClick={addLine} style={styles.addLineBtn}>
              <Plus size={14}/> Add draft line
            </button>
          )}
          {!editing && lines.length === 0 && (
            <div style={styles.empty}>No draft lines recorded.</div>
          )}
        </div>
      </div>

      {/* Cleaning History */}
      <div style={styles.sectionCard}>
        <div style={styles.sectionHead}>
          <h2 style={styles.sectionTitle}>Cleaning History</h2>
        </div>
        {cleanings.length === 0 ? (
          <div style={styles.empty}>No cleanings logged yet.</div>
        ) : (
          <ul style={styles.historyList}>
            {cleanings.map(c => {
              const svc = SERVICE_TYPES.find(s => s.id === c.serviceType);
              return (
                <li key={c.id} style={styles.historyItem}>
                  <Droplets size={14} style={{ color: 'var(--copper)', marginTop: 3 }}/>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>
                      {svc ? `${svc.emoji} ${svc.label}` : 'Service'}
                    </div>
                    <div style={{ fontSize: 12, opacity: 0.7, marginTop: 2 }}>
                      {fmtDateTime(c.date)} · by {c.tech}{c.fromWorkOrder ? ' · from work order' : ''}
                    </div>
                    {c.serviceNotes && (
                      <div style={{ fontSize: 12.5, marginTop: 6, color: 'var(--ink-light)', fontStyle: 'italic', lineHeight: 1.4 }}>
                        "{c.serviceNotes}"
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Work Order History */}
      {workOrders.length > 0 && (
        <div style={styles.sectionCard}>
          <div style={styles.sectionHead}>
            <h2 style={styles.sectionTitle}>Work Orders</h2>
          </div>
          <ul style={styles.historyList}>
            {workOrders.map(w => (
              <li key={w.id} style={styles.historyItem}>
                <ClipboardList size={14} style={{ color: 'var(--copper)' }}/>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500, fontSize: 14 }}>
                    {w.note} {w.priority === 'urgent' && '🔥'}
                  </div>
                  <div style={{ fontSize: 12, opacity: 0.7 }}>
                    {fmtDate(w.requestedAt)} · by {w.requestedBy} · <em>{w.status}</em>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {addingLine && (
        <AddLineModal
          account={account}
          onClose={() => setAddingLine(false)}
          onAdd={(newLine) => {
            const updated = [...lines, newLine];
            setLines(updated);
            onUpdateLines(updated);
            setAddingLine(false);
          }}
        />
      )}
    </div>
  );
}

// =========================================================================
// Add Line Modal — quick way for reps to add a new draft line at an account
// without entering "edit all" mode. Autocompletes brand from existing data.
const KEG_SIZES = [
  '1/6 BBL', '1/4 BBL', '1/2 BBL',
  '20L KEG', '30L KEG', '50L KEG',
  '5 GAL', 'NITRO 1/6 BBL', 'NITRO 1/2 BBL'
];

// Get brand suggestions from all known items (built from SEED_DATA at module load)
const ALL_KNOWN_BRANDS = (() => {
  const set = new Set();
  SEED_DATA.accounts.forEach(a => {
    a.lines.forEach(l => set.add(extractBrand(l.item)));
  });
  return [...set].sort();
})();

// Get product suggestions (everything past the brand, before the size) from all known items
const ALL_KNOWN_PRODUCTS = (() => {
  const map = new Map(); // brand -> Set of product names
  SEED_DATA.accounts.forEach(a => {
    a.lines.forEach(l => {
      const brand = extractBrand(l.item);
      let rest = l.item.substring(brand.length).trim().replace(/^%/, '').trim();
      // Strip trailing size like "1/6 BBL", "20L KEG", etc.
      KEG_SIZES.forEach(sz => {
        if (rest.toUpperCase().endsWith(sz)) {
          rest = rest.substring(0, rest.length - sz.length).trim();
        }
      });
      rest = rest.replace(/%/g, '').trim();
      if (rest) {
        if (!map.has(brand)) map.set(brand, new Set());
        map.get(brand).add(rest);
      }
    });
  });
  return map;
})();

function AddLineModal({ account, onClose, onAdd }) {
  const [brand, setBrand] = useState('');
  const [product, setProduct] = useState('');
  const [size, setSize] = useState('1/6 BBL');
  const [type, setType] = useState('Rotating');
  const [showBrandSuggestions, setShowBrandSuggestions] = useState(false);
  const [showProductSuggestions, setShowProductSuggestions] = useState(false);

  // Filter brand suggestions based on input
  const brandSuggestions = useMemo(() => {
    if (!brand) return ALL_KNOWN_BRANDS.slice(0, 8);
    const term = brand.toLowerCase();
    return ALL_KNOWN_BRANDS.filter(b => b.toLowerCase().includes(term)).slice(0, 8);
  }, [brand]);

  // Filter product suggestions based on selected brand and product input
  const productSuggestions = useMemo(() => {
    const upperBrand = brand.toUpperCase().trim();
    const products = ALL_KNOWN_PRODUCTS.get(upperBrand);
    if (!products) return [];
    const list = [...products];
    if (!product) return list.slice(0, 8);
    const term = product.toLowerCase();
    return list.filter(p => p.toLowerCase().includes(term)).slice(0, 8);
  }, [brand, product]);

  // Build the final item string in the format used everywhere: BRAND PRODUCT SIZE
  const buildItem = () => {
    const b = brand.trim().toUpperCase();
    const p = product.trim().toUpperCase();
    if (!b) return '';
    return [b, p, size].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
  };

  const itemPreview = buildItem();
  const canSave = brand.trim() && size;

  const handleSave = () => {
    if (!canSave) return;
    onAdd({
      item: itemPreview,
      units2026: 0,
      units2025: 0,
      type,
    });
  };

  return (
    <div style={styles.modalOverlay} onClick={onClose}>
      <div style={styles.modal} onClick={e => e.stopPropagation()}>
        <div style={styles.modalHeader}>
          <div>
            <div style={styles.modalEyebrow}>Add Draft Line</div>
            <h2 style={styles.modalTitle}>{account.name}</h2>
            <div style={styles.modalSub}>{account.city}</div>
          </div>
          <button onClick={onClose} style={styles.modalClose}>
            <X size={18}/>
          </button>
        </div>

        <div style={styles.modalBody}>
          {/* Brand */}
          <div style={styles.fieldGroup}>
            <label style={styles.fieldLabel}><Tag size={12}/> Brand</label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                value={brand}
                onChange={e => { setBrand(e.target.value); setShowBrandSuggestions(true); }}
                onFocus={() => setShowBrandSuggestions(true)}
                onBlur={() => setTimeout(() => setShowBrandSuggestions(false), 150)}
                placeholder="e.g. ALLAGASH, AUSTIN ST, BISSELL"
                style={{ ...styles.field, textTransform: 'uppercase' }}
                autoFocus
              />
              {showBrandSuggestions && brandSuggestions.length > 0 && (
                <div style={styles.suggestionList}>
                  {brandSuggestions.map(b => (
                    <button
                      key={b}
                      onMouseDown={() => { setBrand(b); setShowBrandSuggestions(false); }}
                      style={styles.suggestion}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div style={styles.fieldHint}>Pick from the list or type a new brand</div>
          </div>

          {/* Product Name */}
          <div style={styles.fieldGroup}>
            <label style={styles.fieldLabel}>Product Name</label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                value={product}
                onChange={e => { setProduct(e.target.value); setShowProductSuggestions(true); }}
                onFocus={() => setShowProductSuggestions(true)}
                onBlur={() => setTimeout(() => setShowProductSuggestions(false), 150)}
                placeholder="e.g. WHITE ALE, PATINA PALE ALE, SUBSTANCE"
                style={{ ...styles.field, textTransform: 'uppercase' }}
              />
              {showProductSuggestions && productSuggestions.length > 0 && (
                <div style={styles.suggestionList}>
                  {productSuggestions.map(p => (
                    <button
                      key={p}
                      onMouseDown={() => { setProduct(p); setShowProductSuggestions(false); }}
                      style={styles.suggestion}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Keg Size */}
          <div style={styles.fieldGroup}>
            <label style={styles.fieldLabel}>Keg Size</label>
            <div style={styles.sizeGrid}>
              {KEG_SIZES.map(sz => (
                <button
                  key={sz}
                  onClick={() => setSize(sz)}
                  style={{
                    ...styles.sizeBtn,
                    ...(size === sz ? styles.sizeBtnActive : {})
                  }}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Permanent vs Rotating */}
          <div style={styles.fieldGroup}>
            <label style={styles.fieldLabel}>Line Type</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                onClick={() => setType('Permanent')}
                style={{
                  ...styles.typeBtn,
                  ...(type === 'Permanent' ? styles.typeBtnPermActive : {})
                }}
              >
                <span style={{ fontSize: 18 }}>📍</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>Permanent</div>
                  <div style={{ fontSize: 10.5, opacity: 0.75 }}>Year-round, locked tap</div>
                </div>
              </button>
              <button
                onClick={() => setType('Rotating')}
                style={{
                  ...styles.typeBtn,
                  ...(type === 'Rotating' ? styles.typeBtnRotActive : {})
                }}
              >
                <span style={{ fontSize: 18 }}>🔄</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>Rotating</div>
                  <div style={{ fontSize: 10.5, opacity: 0.75 }}>Seasonal or short-run</div>
                </div>
              </button>
            </div>
          </div>

          {/* Preview */}
          {itemPreview && (
            <div style={styles.linePreview}>
              <div style={styles.linePreviewLabel}>Preview</div>
              <div style={{
                ...styles.linePreviewRow,
                borderLeft: type === 'Permanent' ? '3px solid var(--hop)' : '3px solid var(--amber)'
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{itemPreview}</div>
                </div>
                <span style={type === 'Permanent' ? styles.permTag : styles.rotTag}>
                  {type === 'Permanent' ? 'PERM' : 'ROT'}
                </span>
              </div>
            </div>
          )}

          <div style={styles.modalActions}>
            <button onClick={onClose} style={styles.ghostBtn}>Cancel</button>
            <button
              onClick={handleSave}
              disabled={!canSave}
              style={{ ...styles.primaryBtn, opacity: canSave ? 1 : 0.4 }}
            >
              <Plus size={14}/> Add Line
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function DetailsDisplay({ details }) {
  const hasAny = details.phone || details.email || details.gmName || details.gmRole || details.hours || details.notes;
  if (!hasAny) {
    return (
      <div style={styles.detailsEmpty}>
        <Info size={14} style={{ opacity: 0.5 }} />
        <span>No details yet. Tap <strong>Edit</strong> to add phone, GM name, hours, or notes.</span>
      </div>
    );
  }

  // Tappable phone link — strip non-digit chars
  const phoneHref = details.phone ? 'tel:' + details.phone.replace(/[^\d+]/g, '') : null;

  return (
    <div style={styles.detailsGrid}>
      {(details.gmName || details.gmRole) && (
        <div style={styles.detailRow}>
          <User size={14} style={styles.detailIcon} />
          <div>
            <div style={styles.detailValue}>{details.gmName || '—'}</div>
            {details.gmRole && <div style={styles.detailMeta}>{details.gmRole}</div>}
          </div>
        </div>
      )}

      {details.phone && (
        <a href={phoneHref} style={{ ...styles.detailRow, ...styles.detailLink }}>
          <Phone size={14} style={styles.detailIcon} />
          <div>
            <div style={{ ...styles.detailValue, color: 'var(--copper)' }}>{details.phone}</div>
            <div style={styles.detailMeta}>Tap to call</div>
          </div>
        </a>
      )}

      {details.email && (
        <a href={'mailto:' + details.email} style={{ ...styles.detailRow, ...styles.detailLink }}>
          <Mail size={14} style={styles.detailIcon} />
          <div>
            <div style={{ ...styles.detailValue, color: 'var(--copper)' }}>{details.email}</div>
            <div style={styles.detailMeta}>Account contact</div>
          </div>
        </a>
      )}

      {details.hours && Object.values(details.hours).some(v => v) && (
        <div style={styles.detailRow}>
          <Clock size={14} style={styles.detailIcon} />
          <div style={{ flex: 1 }}>
            <div style={styles.detailValue}>Hours</div>
            <div style={styles.hoursTable}>
              {DAY_LABELS.map(d => (
                <div key={d} style={styles.hoursRow}>
                  <span style={styles.hoursDay}>{d}</span>
                  <span style={styles.hoursTime}>{details.hours[d] || 'Closed'}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {details.notes && (
        <div style={styles.detailRow}>
          <FileText size={14} style={styles.detailIcon} />
          <div>
            <div style={styles.detailValue}>Notes</div>
            <div style={styles.detailNotes}>{details.notes}</div>
          </div>
        </div>
      )}

      {details.updatedAt && (
        <div style={styles.detailUpdated}>
          Last updated {fmtDate(details.updatedAt)}{details.updatedBy ? ' by ' + details.updatedBy : ''}
        </div>
      )}
    </div>
  );
}

function DetailsEditor({ details, setDetails }) {
  const hours = details.hours || {};
  const setField = (key, val) => setDetails({ ...details, [key]: val });
  const setHour = (day, val) => setDetails({ ...details, hours: { ...hours, [day]: val } });

  // Quick-fill helpers
  const fillStandardBar = () => {
    setDetails({
      ...details,
      hours: {
        Mon: '11am–12am', Tue: '11am–12am', Wed: '11am–12am',
        Thu: '11am–1am', Fri: '11am–1am', Sat: '11am–1am', Sun: '11am–10pm',
      },
    });
  };
  const fillRestaurant = () => {
    setDetails({
      ...details,
      hours: {
        Mon: '4pm–9pm', Tue: '4pm–9pm', Wed: '4pm–9pm',
        Thu: '4pm–10pm', Fri: '4pm–10pm', Sat: '11am–10pm', Sun: '11am–9pm',
      },
    });
  };
  const copyToWeekdays = () => {
    const v = hours.Mon || '';
    setDetails({ ...details, hours: { ...hours, Tue: v, Wed: v, Thu: v, Fri: v } });
  };

  return (
    <div style={styles.detailsEditGrid}>
      <div style={styles.fieldGroup}>
        <label style={styles.fieldLabel}><User size={12}/> GM / Buyer Name</label>
        <input
          type="text"
          value={details.gmName || ''}
          onChange={e => setField('gmName', e.target.value)}
          placeholder="e.g. Sarah Mitchell"
          style={styles.field}
        />
      </div>

      <div style={styles.fieldGroup}>
        <label style={styles.fieldLabel}>Their Role / Title (optional)</label>
        <input
          type="text"
          value={details.gmRole || ''}
          onChange={e => setField('gmRole', e.target.value)}
          placeholder="e.g. Beverage Director, Owner, Beer Buyer"
          style={styles.field}
        />
      </div>

      <div style={styles.fieldGroup}>
        <label style={styles.fieldLabel}><Phone size={12}/> Phone</label>
        <input
          type="tel"
          value={details.phone || ''}
          onChange={e => setField('phone', e.target.value)}
          placeholder="(207) 555-1234"
          style={styles.field}
        />
      </div>

      <div style={styles.fieldGroup}>
        <label style={styles.fieldLabel}><Mail size={12}/> Account Contact Email</label>
        <input
          type="email"
          value={details.email || ''}
          onChange={e => setField('email', e.target.value)}
          placeholder="gm@account.com (used for service-call notifications)"
          style={styles.field}
        />
      </div>

      <div style={styles.fieldGroup}>
        <label style={styles.fieldLabel}><Clock size={12}/> Hours of Operation</label>
        <div style={styles.hoursPresets}>
          <button onClick={fillStandardBar} style={styles.presetBtn}>Standard bar</button>
          <button onClick={fillRestaurant} style={styles.presetBtn}>Restaurant</button>
          {hours.Mon && <button onClick={copyToWeekdays} style={styles.presetBtn}>Copy Mon → weekdays</button>}
        </div>
        <div style={styles.hoursEditTable}>
          {DAY_LABELS.map(d => (
            <div key={d} style={styles.hoursEditRow}>
              <span style={styles.hoursEditDay}>{d}</span>
              <input
                type="text"
                value={hours[d] || ''}
                onChange={e => setHour(d, e.target.value)}
                placeholder="e.g. 11am–10pm or Closed"
                style={styles.hoursEditInput}
              />
            </div>
          ))}
        </div>
      </div>

      <div style={styles.fieldGroup}>
        <label style={styles.fieldLabel}><FileText size={12}/> Notes</label>
        <textarea
          value={details.notes || ''}
          onChange={e => setField('notes', e.target.value)}
          placeholder="Parking, back door access, when GM is in, who to ask for, walk-in cooler location, etc."
          rows={3}
          style={{ ...styles.field, fontFamily: 'var(--font-body)', resize: 'vertical' }}
        />
      </div>
    </div>
  );
}

// =========================================================================
// Service completion modal (simple version - no email).
// Shows up when Matt taps "Complete Service" or completes a work order.
const SERVICE_TYPES = [
  { id: 'cleaning', label: 'Line Cleaning', emoji: '🧽' },
  { id: 'repair', label: 'Repair / Fix', emoji: '🔧' },
  { id: 'install', label: 'New Install', emoji: '🍺' },
  { id: 'inspection', label: 'Inspection / Check', emoji: '👀' },
  { id: 'other', label: 'Other Service', emoji: '📋' },
];

function CompleteServiceModal({ account, workOrder, preset, currentUser, onClose, onComplete }) {
  const [serviceType, setServiceType] = useState(preset?.serviceType || 'cleaning');
  const [serviceNotes, setServiceNotes] = useState(preset?.serviceNotes || '');

  if (!account) return null;

  const handleComplete = async () => {
    await onComplete({ serviceType, serviceNotes });
  };

  return (
    <div style={styles.modalOverlay} onClick={onClose}>
      <div style={styles.modal} onClick={e => e.stopPropagation()}>
        <div style={styles.modalHeader}>
          <div>
            <div style={styles.modalEyebrow}>Complete Service</div>
            <h2 style={styles.modalTitle}>{account.name}</h2>
            <div style={styles.modalSub}>{account.city}</div>
          </div>
          <button onClick={onClose} style={styles.modalClose}>
            <X size={18}/>
          </button>
        </div>

        <div style={styles.modalBody}>
          <div style={styles.fieldGroup}>
            <label style={styles.fieldLabel}>What was done?</label>
            <div style={styles.serviceTypeGrid}>
              {SERVICE_TYPES.map(t => (
                <button
                  key={t.id}
                  onClick={() => setServiceType(t.id)}
                  style={{
                    ...styles.serviceTypeBtn,
                    ...(serviceType === t.id ? styles.serviceTypeBtnActive : {})
                  }}
                >
                  <span style={{ fontSize: 18 }}>{t.emoji}</span>
                  <span style={{ fontSize: 12.5, fontWeight: 600 }}>{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.fieldLabel}>Service Notes</label>
            <textarea
              value={serviceNotes}
              onChange={e => setServiceNotes(e.target.value)}
              placeholder="What you did, parts used, follow-up needed, condition observed..."
              rows={5}
              style={{ ...styles.field, fontFamily: 'var(--font-body)', resize: 'vertical' }}
            />
          </div>

          {workOrder && (
            <div style={styles.woReferenceCard}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-soft)', marginBottom: 4 }}>
                Original Request
              </div>
              <div style={{ fontSize: 13.5, color: 'var(--ink)', fontStyle: 'italic' }}>
                "{workOrder.note}"
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-soft)', marginTop: 4 }}>
                from {workOrder.requestedBy} · {fmtDate(workOrder.requestedAt)}
              </div>
            </div>
          )}

          <div style={styles.modalActions}>
            <button onClick={onClose} style={styles.ghostBtn}>Cancel</button>
            <button onClick={handleComplete} style={styles.primaryBtnLg}>
              <Check size={15}/> Log Service
            </button>
          </div>

          <div style={styles.modalHint}>
            This service will appear on today's daily report, which Dan or Christian can export as a PDF at end of day.
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
function WorkOrdersView({ workOrders, currentUser, cleanings, onApprove, onDecline, onComplete }) {
  const [tab, setTab] = useState('pending');
  const [declineId, setDeclineId] = useState(null);
  const [declineReason, setDeclineReason] = useState('');

  const filtered = workOrders.filter(w => w.status === tab);
  const canApprove = currentUser.role === 'manager';
  const canComplete = currentUser.role === 'tech_rep' || currentUser.role === 'manager';

  return (
    <div>
      <h2 style={styles.viewTitle}>Work Orders</h2>

      <div style={styles.subTabs}>
        {['pending', 'approved', 'completed', 'declined'].map(t => {
          const count = workOrders.filter(w => w.status === t).length;
          return (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{ ...styles.subTab, ...(tab === t ? styles.subTabActive : {}) }}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)} {count > 0 && <span style={styles.subTabCount}>{count}</span>}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div style={styles.empty}>No {tab} work orders.</div>
      ) : (
        <div>
          {filtered.map(w => {
            const lastClean = cleanings[w.accountId]?.[0];
            const days = daysSince(lastClean?.date);
            return (
              <div key={w.id} style={styles.woCard}>
                <div style={styles.woTop}>
                  <div style={{ flex: 1 }}>
                    <div style={styles.woAccount}>
                      {w.accountName}
                      {w.priority === 'urgent' && <span style={styles.urgentTag}>🔥 URGENT</span>}
                    </div>
                    <div style={styles.woMeta}>{w.city}</div>
                  </div>
                  <div style={styles.woStatus}>
                    {w.status === 'pending' && <span style={styles.statusPending}><Clock size={11}/> Pending</span>}
                    {w.status === 'approved' && <span style={styles.statusApproved}><Check size={11}/> Approved</span>}
                    {w.status === 'completed' && <span style={styles.statusCompleted}><CheckCircle2 size={11}/> Completed</span>}
                    {w.status === 'declined' && <span style={styles.statusDeclined}><X size={11}/> Declined</span>}
                  </div>
                </div>

                <div style={styles.woNote}>{w.note}</div>

                <div style={styles.woFooter}>
                  <div style={{ fontSize: 12, opacity: 0.7 }}>
                    Requested by <strong>{w.requestedBy}</strong> · {fmtDate(w.requestedAt)}
                    {lastClean && <> · last cleaned {days}d ago</>}
                  </div>
                </div>

                {w.status === 'approved' && w.approvedBy && (
                  <div style={styles.woAuditLine}>
                    ✓ Approved by {w.approvedBy} · {fmtDate(w.approvedAt)}
                  </div>
                )}
                {w.status === 'completed' && (
                  <div style={styles.woAuditLine}>
                    ✓ Completed by {w.completedBy} · {fmtDate(w.completedAt)}
                  </div>
                )}
                {w.status === 'declined' && (
                  <div style={styles.woAuditLine}>
                    ✗ Declined by {w.declinedBy} · {fmtDate(w.declinedAt)}
                    {w.declineReason && <div style={{ marginTop: 4 }}>Reason: {w.declineReason}</div>}
                  </div>
                )}

                {/* Action buttons */}
                {w.status === 'pending' && canApprove && (
                  <div style={styles.woActions}>
                    {declineId === w.id ? (
                      <div style={{ width: '100%' }}>
                        <input
                          type="text"
                          value={declineReason}
                          onChange={e => setDeclineReason(e.target.value)}
                          placeholder="Reason for declining (e.g. cleaned 2 weeks ago)"
                          style={styles.declineInput}
                        />
                        <div style={{ display: 'flex', gap: 6, marginTop: 8, justifyContent: 'flex-end' }}>
                          <button onClick={() => { setDeclineId(null); setDeclineReason(''); }} style={styles.ghostBtn}>Cancel</button>
                          <button
                            onClick={() => { onDecline(w.id, declineReason); setDeclineId(null); setDeclineReason(''); }}
                            style={styles.dangerBtn}
                          >
                            Confirm Decline
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <button onClick={() => setDeclineId(w.id)} style={styles.ghostBtn}><X size={13}/> Decline</button>
                        <button onClick={() => onApprove(w.id)} style={styles.primaryBtn}><Check size={13}/> Approve</button>
                      </>
                    )}
                  </div>
                )}
                {w.status === 'approved' && canComplete && (
                  <div style={styles.woActions}>
                    <button onClick={() => onComplete(w.id)} style={styles.primaryBtn}>
                      <Droplets size={13}/> Mark Cleaned
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// =========================================================================
function BrandsView({ accounts, cleanings, onSelectAccount }) {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('overdue'); // overdue | name | placements
  const [thresholdDays, setThresholdDays] = useState(60);
  const [expandedBrand, setExpandedBrand] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all'); // all | overdue | warning | clean | never

  // Build brand -> array of placements with cleaning info
  const brands = useMemo(() => {
    const map = {};
    accounts.forEach(acc => {
      const lastClean = cleanings[acc.id]?.[0];
      const lastCleanDate = lastClean?.date || null;
      acc.lines.forEach(line => {
        const brand = extractBrand(line.item);
        if (!map[brand]) {
          map[brand] = { brand, placements: [], items: new Set() };
        }
        map[brand].items.add(line.item);
        map[brand].placements.push({
          accountId: acc.id,
          accountName: acc.name,
          city: acc.city,
          rep: acc.rep,
          item: line.item,
          type: line.type,
          lastCleanDate,
          lastCleanBy: lastClean?.tech || null,
          daysSince: lastCleanDate ? Math.floor((Date.now() - new Date(lastCleanDate).getTime()) / 86400000) : null,
        });
      });
    });

    return Object.values(map).map(b => {
      const overdue = b.placements.filter(p => p.daysSince === null || p.daysSince > thresholdDays).length;
      const warning = b.placements.filter(p => p.daysSince !== null && p.daysSince > 30 && p.daysSince <= thresholdDays).length;
      const clean = b.placements.filter(p => p.daysSince !== null && p.daysSince <= 30).length;
      const never = b.placements.filter(p => p.daysSince === null).length;
      // Oldest cleaning across all placements (or null if any are never cleaned)
      const oldestDays = b.placements.reduce((max, p) => {
        if (p.daysSince === null) return Infinity;
        return Math.max(max, p.daysSince);
      }, 0);
      return {
        ...b,
        itemCount: b.items.size,
        placementCount: b.placements.length,
        accountCount: new Set(b.placements.map(p => p.accountId)).size,
        overdue, warning, clean, never,
        oldestDays: oldestDays === Infinity ? null : oldestDays,
      };
    });
  }, [accounts, cleanings, thresholdDays]);

  const filtered = useMemo(() => {
    const term = search.toLowerCase().trim();
    let list = brands.filter(b => !term || b.brand.toLowerCase().includes(term));

    if (filterStatus === 'overdue') list = list.filter(b => b.overdue > 0);
    else if (filterStatus === 'warning') list = list.filter(b => b.warning > 0);
    else if (filterStatus === 'clean') list = list.filter(b => b.overdue === 0 && b.warning === 0);
    else if (filterStatus === 'never') list = list.filter(b => b.never > 0);

    if (sortBy === 'overdue') {
      list.sort((a, b) => {
        // Brands with overdue+never first, then by oldest days desc
        const aBad = a.overdue + a.never;
        const bBad = b.overdue + b.never;
        if (bBad !== aBad) return bBad - aBad;
        return (b.oldestDays ?? -1) - (a.oldestDays ?? -1);
      });
    } else if (sortBy === 'name') {
      list.sort((a, b) => a.brand.localeCompare(b.brand));
    } else if (sortBy === 'placements') {
      list.sort((a, b) => b.placementCount - a.placementCount);
    }
    return list;
  }, [brands, search, sortBy, filterStatus]);

  const totals = useMemo(() => ({
    overdue: brands.reduce((s, b) => s + b.overdue, 0),
    warning: brands.reduce((s, b) => s + b.warning, 0),
    clean: brands.reduce((s, b) => s + b.clean, 0),
    never: brands.reduce((s, b) => s + b.never, 0),
  }), [brands]);

  return (
    <div>
      <h2 style={styles.viewTitle}>Brand Cleaning Status</h2>

      <div style={styles.brandSummary}>
        <div style={styles.summaryStat}>
          <div style={{ ...styles.summaryNum, color: 'var(--copper-deep)' }}>{totals.overdue + totals.never}</div>
          <div style={styles.summaryLabel}>Overdue / Never</div>
        </div>
        <div style={styles.summaryDivider}/>
        <div style={styles.summaryStat}>
          <div style={{ ...styles.summaryNum, color: '#7d5510' }}>{totals.warning}</div>
          <div style={styles.summaryLabel}>Warning</div>
        </div>
        <div style={styles.summaryDivider}/>
        <div style={styles.summaryStat}>
          <div style={{ ...styles.summaryNum, color: 'var(--hop-deep)' }}>{totals.clean}</div>
          <div style={styles.summaryLabel}>Recently Clean</div>
        </div>
      </div>

      <div style={styles.toolbar}>
        <div style={styles.searchWrap}>
          <Search size={15} style={styles.searchIcon} />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search brand…"
            style={styles.search}
          />
        </div>
      </div>

      <div style={styles.brandControls}>
        <div style={styles.brandControlGroup}>
          <label style={styles.controlLabel}>Overdue if &gt;</label>
          <select value={thresholdDays} onChange={e => setThresholdDays(Number(e.target.value))} style={styles.filterSm}>
            <option value={30}>30 days</option>
            <option value={45}>45 days</option>
            <option value={60}>60 days</option>
            <option value={90}>90 days</option>
            <option value={120}>120 days</option>
          </select>
        </div>
        <div style={styles.brandControlGroup}>
          <label style={styles.controlLabel}><ArrowUpDown size={11}/></label>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={styles.filterSm}>
            <option value="overdue">Most overdue</option>
            <option value="name">Brand name</option>
            <option value="placements">Most placements</option>
          </select>
        </div>
      </div>

      <div style={styles.statusChipRow}>
        {['all', 'overdue', 'warning', 'clean', 'never'].map(s => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            style={{
              ...styles.statusChip,
              ...(filterStatus === s ? styles.statusChipActive : {})
            }}
          >
            {s === 'all' ? 'All' : s === 'never' ? 'Never cleaned' : s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={styles.empty}>No brands match your filters.</div>
      )}

      {filtered.map(b => {
        const expanded = expandedBrand === b.brand;
        const headerStatus = b.overdue + b.never > 0
          ? { bg: 'rgba(184, 97, 45, 0.15)', color: 'var(--copper-deep)' }
          : b.warning > 0
            ? { bg: 'rgba(212, 149, 56, 0.18)', color: '#7d5510' }
            : { bg: 'rgba(107, 142, 61, 0.15)', color: 'var(--hop-deep)' };
        return (
          <div key={b.brand} style={styles.brandCard}>
            <button onClick={() => setExpandedBrand(expanded ? null : b.brand)} style={styles.brandHeader}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={styles.brandName}>{b.brand}</div>
                <div style={styles.brandMeta}>
                  {b.placementCount} {b.placementCount === 1 ? 'placement' : 'placements'} · {b.accountCount} {b.accountCount === 1 ? 'account' : 'accounts'} · {b.itemCount} SKU{b.itemCount === 1 ? '' : 's'}
                </div>
              </div>
              <div style={styles.brandStatusBlock}>
                <div style={{ ...styles.brandStatusBadge, background: headerStatus.bg, color: headerStatus.color }}>
                  {b.never > 0 && <span title="Never cleaned">{b.never}× ⚠</span>}
                  {b.never > 0 && b.overdue > 0 && <span style={{ opacity: 0.4, margin: '0 4px' }}>·</span>}
                  {b.overdue > 0 && <span>{b.overdue} overdue</span>}
                  {b.overdue === 0 && b.never === 0 && b.warning > 0 && <span>{b.warning} warning</span>}
                  {b.overdue === 0 && b.never === 0 && b.warning === 0 && <span><Check size={11}/> all clean</span>}
                </div>
                {expanded ? <ChevronDown size={16} style={{ opacity: 0.5, marginLeft: 6 }}/> : <ChevronRight size={16} style={{ opacity: 0.5, marginLeft: 6 }}/>}
              </div>
            </button>

            {expanded && (
              <div style={styles.brandBody}>
                {b.placements
                  .slice()
                  .sort((a, b) => {
                    // Never-cleaned first, then by daysSince desc
                    if (a.daysSince === null && b.daysSince !== null) return -1;
                    if (b.daysSince === null && a.daysSince !== null) return 1;
                    if (a.daysSince === null && b.daysSince === null) return 0;
                    return b.daysSince - a.daysSince;
                  })
                  .map((p, i) => {
                    const isOverdue = p.daysSince === null || p.daysSince > thresholdDays;
                    const isWarn = p.daysSince !== null && p.daysSince > 30 && p.daysSince <= thresholdDays;
                    const dotStyle = isOverdue
                      ? { background: 'var(--copper)' }
                      : isWarn
                        ? { background: 'var(--amber)' }
                        : { background: 'var(--hop)' };
                    return (
                      <button
                        key={i}
                        onClick={() => {
                          const acc = accounts.find(a => a.id === p.accountId);
                          if (acc) onSelectAccount(acc);
                        }}
                        style={styles.brandPlacementRow}
                      >
                        <div style={{ ...styles.brandDot, ...dotStyle }}/>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={styles.brandPlacementAccount}>
                            {p.accountName} <span style={styles.brandPlacementCity}>· {p.city}</span>
                          </div>
                          <div style={styles.brandPlacementItem}>
                            {p.item.replace(b.brand, '').trim() || p.item}
                          </div>
                        </div>
                        <div style={styles.brandPlacementRight}>
                          {p.daysSince === null ? (
                            <span style={{ ...styles.cleanBadge, ...styles.cleanBadgeNone }}>
                              never
                            </span>
                          ) : (
                            <span style={{
                              ...styles.cleanBadge,
                              ...(p.daysSince > thresholdDays ? styles.cleanBadgeStale : p.daysSince > 30 ? styles.cleanBadgeWarn : styles.cleanBadgeOk)
                            }}>
                              {p.daysSince}d
                            </span>
                          )}
                          <ChevronRight size={14} style={{ opacity: 0.35 }}/>
                        </div>
                      </button>
                    );
                  })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// =========================================================================
// Daily Report — shows today's services grouped by type, downloadable as PDF.
function DailyReportView({ cleanings, accounts, workOrders }) {
  // Get start/end of today in local time
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);
  const tomorrow = useMemo(() => {
    const d = new Date(today);
    d.setDate(d.getDate() + 1);
    return d;
  }, [today]);

  // Collect all cleanings from today, with account info attached
  const todaysServices = useMemo(() => {
    const list = [];
    Object.entries(cleanings).forEach(([accId, entries]) => {
      const account = accounts.find(a => a.id === accId);
      if (!account) return;
      entries.forEach(c => {
        const date = new Date(c.date);
        if (date >= today && date < tomorrow) {
          list.push({ ...c, account });
        }
      });
    });
    // Sort by time ascending (earliest first, chronological for the day)
    return list.sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [cleanings, accounts, today, tomorrow]);

  // Group by service type
  const grouped = useMemo(() => {
    const groups = {};
    SERVICE_TYPES.forEach(t => { groups[t.id] = []; });
    todaysServices.forEach(s => {
      const type = s.serviceType || 'other';
      if (!groups[type]) groups[type] = [];
      groups[type].push(s);
    });
    return groups;
  }, [todaysServices]);

  // Unique techs today
  const techs = useMemo(() => {
    return [...new Set(todaysServices.map(s => s.tech))];
  }, [todaysServices]);

  // Unique accounts today
  const accountCount = useMemo(() => {
    return new Set(todaysServices.map(s => s.account.id)).size;
  }, [todaysServices]);

  const dateStr = today.toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
  });

  const handleDownloadPDF = () => {
    const svcTypeLabel = (id) => SERVICE_TYPES.find(s => s.id === id)?.label || id;

    // Build clean printable HTML — opens in a new window where the user can
    // use the browser's built-in "Save as PDF" or "Print" function.
    // This works on every device without external libraries.
    let sectionsHTML = '';
    if (todaysServices.length === 0) {
      sectionsHTML = '<p class="empty">No services logged today.</p>';
    } else {
      SERVICE_TYPES.forEach(type => {
        const services = grouped[type.id] || [];
        if (services.length === 0) return;
        sectionsHTML += `<section class="section">
          <h2>${type.label} <span class="count">${services.length}</span></h2>`;
        services.forEach(s => {
          const timeStr = new Date(s.date).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
          sectionsHTML += `
            <div class="entry">
              <div class="entry-head">
                <div>
                  <strong>${escapeHTML(s.account.name)}</strong>
                  <span class="city">— ${escapeHTML(s.account.city)}</span>
                </div>
                <span class="time">${timeStr}</span>
              </div>
              <div class="meta">Rep: ${escapeHTML(s.account.rep || 'Unassigned')} · Technician: ${escapeHTML(s.tech)}${s.fromWorkOrder ? ' · resolved work order' : ''}</div>
              ${s.serviceNotes ? `<div class="notes">${escapeHTML(s.serviceNotes)}</div>` : ''}
            </div>`;
        });
        sectionsHTML += `</section>`;
      });
    }

    const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Daily Service Report — ${dateStr}</title>
<style>
  * { box-sizing: border-box; }
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #1a1410; max-width: 720px; margin: 0 auto; padding: 30px 24px; background: white; line-height: 1.4; }
  h1 { font-family: Georgia, serif; font-size: 28px; margin: 0 0 4px; color: #000; }
  .sub { font-size: 13px; color: #555; }
  .date { font-size: 15px; font-weight: 700; margin-top: 8px; padding-bottom: 12px; border-bottom: 2px solid #000; }
  .summary { font-size: 13px; color: #333; margin: 16px 0 24px; line-height: 1.7; }
  .summary strong { color: #000; }
  .section { margin-bottom: 24px; page-break-inside: avoid; }
  .section h2 { font-family: Georgia, serif; font-size: 17px; margin: 0 0 10px; padding-bottom: 6px; border-bottom: 1px solid #888; color: #000; }
  .count { background: #1a1410; color: #d49538; font-size: 11px; padding: 2px 8px; border-radius: 10px; margin-left: 6px; font-family: -apple-system, sans-serif; font-weight: 700; }
  .entry { padding: 10px 0; border-bottom: 1px dotted #ccc; page-break-inside: avoid; }
  .entry-head { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
  .entry-head strong { font-size: 14px; color: #000; }
  .city { font-size: 12px; color: #555; margin-left: 4px; }
  .time { font-size: 11px; color: #666; font-family: ui-monospace, monospace; white-space: nowrap; }
  .meta { font-size: 11.5px; color: #666; margin-top: 4px; }
  .notes { font-size: 12.5px; color: #222; margin-top: 8px; padding: 6px 10px; border-left: 3px solid #b8612d; background: #faf6ef; font-style: italic; }
  .empty { font-style: italic; color: #888; padding: 30px 0; text-align: center; }
  .footer { margin-top: 36px; padding-top: 14px; border-top: 1px solid #aaa; font-size: 10.5px; color: #888; text-align: center; font-style: italic; }
  .actions { position: sticky; top: 0; background: white; padding: 12px 0; margin-bottom: 18px; border-bottom: 1px solid #eee; display: flex; gap: 10px; align-items: center; }
  .actions button { padding: 10px 18px; font-size: 14px; font-weight: 600; background: #b8612d; color: white; border: none; border-radius: 7px; cursor: pointer; }
  .actions button:hover { background: #8a4520; }
  .actions .hint { font-size: 12px; color: #666; }
  @media print {
    .actions { display: none !important; }
    body { padding: 0; }
    @page { margin: 0.5in; }
  }
</style>
</head>
<body>
  <div class="actions">
    <button onclick="window.print()">🖨 Print / Save as PDF</button>
    <span class="hint">Use your browser's print dialog → "Save as PDF"</span>
  </div>
  <h1>Daily Service Report</h1>
  <div class="sub">Team Toolan · Southern Maine</div>
  <div class="date">${dateStr}</div>
  <div class="summary">
    <strong>${todaysServices.length}</strong> service${todaysServices.length === 1 ? '' : 's'} ·
    <strong>${accountCount}</strong> account${accountCount === 1 ? '' : 's'} ·
    <strong>${techs.length}</strong> technician${techs.length === 1 ? '' : 's'}
    ${techs.length > 0 ? `<br><span style="color:#666;">Field team: ${escapeHTML(techs.join(', '))}</span>` : ''}
  </div>
  ${sectionsHTML}
  <div class="footer">Generated ${new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })} · Team Toolan Draft Lines</div>
</body>
</html>`;

    // Try opening in a new window first
    const win = window.open('', '_blank');
    if (win && win.document) {
      win.document.write(html);
      win.document.close();
      win.focus();
    } else {
      // Popup blocked or sandbox restriction — fall back to download as HTML file
      const blob = new Blob([html], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const dd = String(today.getDate()).padStart(2, '0');
      a.href = url;
      a.download = `TeamToolan-DailyReport-${yyyy}-${mm}-${dd}.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      alert('Report downloaded as HTML. Open it in your browser, then use Print → Save as PDF.');
    }
  };

  // HTML-escape helper to prevent broken output from quotes or special chars in account names
  const escapeHTML = (s) => String(s || '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  // Plain-text version of the report — backup if PDF doesn't work
  const buildTextReport = () => {
    const lines = [];
    lines.push('═══════════════════════════════════════');
    lines.push('  DAILY SERVICE REPORT');
    lines.push('  Team Toolan · Southern Maine');
    lines.push(`  ${dateStr}`);
    lines.push('═══════════════════════════════════════');
    lines.push('');
    lines.push(`${todaysServices.length} service${todaysServices.length === 1 ? '' : 's'} · ${accountCount} account${accountCount === 1 ? '' : 's'} · ${techs.length} technician${techs.length === 1 ? '' : 's'}`);
    if (techs.length > 0) {
      lines.push(`Field team: ${techs.join(', ')}`);
    }
    lines.push('');

    if (todaysServices.length === 0) {
      lines.push('No services logged today.');
    } else {
      SERVICE_TYPES.forEach(type => {
        const services = grouped[type.id] || [];
        if (services.length === 0) return;
        lines.push('───────────────────────────────────────');
        lines.push(`${type.label.toUpperCase()} (${services.length})`);
        lines.push('───────────────────────────────────────');
        services.forEach(s => {
          const timeStr = new Date(s.date).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
          lines.push('');
          lines.push(`• ${s.account.name}  [${timeStr}]`);
          lines.push(`  ${s.account.city} · Rep: ${s.account.rep || 'Unassigned'} · Tech: ${s.tech}`);
          if (s.fromWorkOrder) lines.push(`  ↳ Resolved a pending work order`);
          if (s.serviceNotes) {
            lines.push(`  Notes: ${s.serviceNotes}`);
          }
        });
        lines.push('');
      });
    }

    lines.push('');
    lines.push(`Generated ${new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}`);
    return lines.join('\n');
  };

  const handleCopyText = async () => {
    const text = buildTextReport();
    try {
      await navigator.clipboard.writeText(text);
      alert('Report copied to clipboard. Paste into email, Notes, or Slack.');
    } catch {
      // Fallback: show in a prompt for manual copy
      window.prompt('Copy this report:', text);
    }
  };

  return (
    <div>
      {/* SCREEN VIEW */}
      <div>
        <div style={styles.reportHeader}>
          <div>
            <h2 style={styles.viewTitle}>Daily Report</h2>
            <div style={styles.reportDate}>
              <Calendar size={14} style={{ marginRight: 6, opacity: 0.6, verticalAlign: '-2px' }}/>
              {dateStr}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
            <button onClick={handleDownloadPDF} style={styles.primaryBtnLg}>
              <FileDown size={15}/> Download PDF
            </button>
            <button onClick={handleCopyText} style={styles.secondaryBtnSm}>
              <Copy size={13}/> Copy as Text
            </button>
          </div>
        </div>

        {/* Summary cards */}
        <div style={styles.reportSummary}>
          <div style={styles.reportSummaryStat}>
            <div style={{ ...styles.summaryNum, color: 'var(--copper)' }}>{todaysServices.length}</div>
            <div style={styles.summaryLabel}>Services</div>
          </div>
          <div style={styles.summaryDivider}/>
          <div style={styles.reportSummaryStat}>
            <div style={{ ...styles.summaryNum, color: 'var(--hop-deep)' }}>{accountCount}</div>
            <div style={styles.summaryLabel}>Accounts</div>
          </div>
          <div style={styles.summaryDivider}/>
          <div style={styles.reportSummaryStat}>
            <div style={{ ...styles.summaryNum, color: 'var(--stout)' }}>{techs.length}</div>
            <div style={styles.summaryLabel}>Tech{techs.length === 1 ? '' : 's'}</div>
          </div>
        </div>

        {techs.length > 0 && (
          <div style={styles.reportTechs}>
            <span style={styles.controlLabel}>Today's Field Team:</span>
            <span> {techs.join(', ')}</span>
          </div>
        )}

        {todaysServices.length === 0 ? (
          <div style={styles.empty}>
            <div style={{ fontSize: 14 }}>No services logged today yet.</div>
            <div style={{ fontSize: 12, marginTop: 6, fontStyle: 'normal' }}>
              Once Matt or the team logs cleanings, repairs, or installs, they'll appear here.
            </div>
          </div>
        ) : (
          <>
            {SERVICE_TYPES.map(type => {
              const services = grouped[type.id] || [];
              if (services.length === 0) return null;
              return (
                <section key={type.id} style={styles.reportSection}>
                  <div style={styles.reportSectionHeader}>
                    <span style={{ fontSize: 20 }}>{type.emoji}</span>
                    <span style={styles.reportSectionTitle}>{type.label}</span>
                    <span style={styles.reportSectionCount}>{services.length}</span>
                  </div>
                  <div style={styles.reportEntries}>
                    {services.map(s => (
                      <div key={s.id} style={styles.reportEntry}>
                        <div style={styles.reportEntryHeader}>
                          <div style={{ flex: 1 }}>
                            <div style={styles.reportEntryAccount}>{s.account.name}</div>
                            <div style={styles.reportEntryMeta}>
                              {s.account.city} · {s.account.rep || 'Unassigned'}
                            </div>
                          </div>
                          <div style={styles.reportEntryTime}>
                            {new Date(s.date).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                          </div>
                        </div>
                        {s.serviceNotes && (
                          <div style={styles.reportEntryNotes}>"{s.serviceNotes}"</div>
                        )}
                        <div style={styles.reportEntryFooter}>
                          <span>by {s.tech}</span>
                          {s.fromWorkOrder && <span> · resolved work order</span>}
                          <span> · {s.account.lines.length} draft line{s.account.lines.length === 1 ? '' : 's'} at account</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </>
        )}

        <div style={styles.reportFooter}>
          Team Toolan Draft Lines · Generated {new Date().toLocaleString('en-US', { dateStyle: 'short', timeStyle: 'short' })}
        </div>
      </div>
    </div>
  );
}

// =========================================================================
const globalCSS = `
  :root {
    --bg: #f7f3ec;
    --bg-elev: #fffcf6;
    --paper: #fdf9f1;
    --ink: #1a1410;
    --ink-light: #5c4f44;
    --ink-soft: #8a7a6c;
    --copper: #b8612d;
    --copper-deep: #8a4520;
    --amber: #d49538;
    --hop: #6b8e3d;
    --hop-deep: #4e6b2b;
    --stout: #2a1f17;
    --line: rgba(26, 20, 16, 0.08);
    --line-strong: rgba(26, 20, 16, 0.16);
    --shadow-sm: 0 1px 2px rgba(26, 20, 16, 0.04), 0 1px 1px rgba(26, 20, 16, 0.03);
    --shadow-md: 0 2px 8px rgba(26, 20, 16, 0.06), 0 1px 3px rgba(26, 20, 16, 0.04);
    --font-display: 'Bebas Neue', 'Oswald', 'Impact', sans-serif;
    --font-body: 'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    --font-serif: 'Source Serif Pro', Georgia, serif;
  }

  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700&family=Source+Serif+Pro:wght@600;700&display=swap');

  * { box-sizing: border-box; }
  body { margin: 0; }

  @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
  @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  @keyframes slideDown { from { transform: translateY(-100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes slideUpModal { from { transform: translateY(100%); } to { transform: translateY(0); } }

  button { font-family: var(--font-body); cursor: pointer; border: none; background: none; color: inherit; }
  button:hover { filter: brightness(0.97); }
  button:active { transform: scale(0.98); }
  input, textarea, select { font-family: var(--font-body); }
  input:focus, textarea:focus, select:focus { outline: 2px solid var(--copper); outline-offset: 1px; }

  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--line-strong); border-radius: 3px; }
`;

const styles = {
  app: {
    minHeight: '100vh',
    background: 'var(--bg)',
    backgroundImage: 'radial-gradient(circle at 15% 8%, rgba(184, 97, 45, 0.04) 0%, transparent 45%), radial-gradient(circle at 85% 90%, rgba(107, 142, 61, 0.04) 0%, transparent 45%)',
    fontFamily: 'var(--font-body)',
    color: 'var(--ink)',
    paddingBottom: 60,
  },
  loading: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    color: 'var(--ink-light)',
  },
  header: {
    background: 'var(--paper)',
    borderBottom: '1px solid var(--line)',
    position: 'sticky',
    top: 0,
    zIndex: 50,
    boxShadow: 'var(--shadow-sm)',
  },
  headerInner: {
    padding: '14px 16px 10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  brand: { display: 'flex', alignItems: 'center', gap: 11 },
  brandMark: {
    width: 38, height: 38,
    background: 'var(--stout)',
    color: 'var(--amber)',
    borderRadius: 10,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: 'inset 0 -2px 0 rgba(0,0,0,0.2), 0 2px 6px rgba(42, 31, 23, 0.25)',
  },
  brandTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: 19,
    letterSpacing: '0.12em',
    lineHeight: 1,
    color: 'var(--stout)',
  },
  brandSub: {
    fontSize: 10.5,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: 'var(--ink-soft)',
    marginTop: 3,
    fontWeight: 500,
  },
  userSelect: {
    background: 'var(--bg-elev)',
    border: '1px solid var(--line-strong)',
    borderRadius: 8,
    padding: '7px 9px',
    fontSize: 12,
    fontWeight: 500,
    color: 'var(--ink)',
    maxWidth: 180,
  },
  tabs: {
    display: 'flex',
    padding: '0 8px',
    gap: 2,
    borderTop: '1px solid var(--line)',
  },
  tab: {
    flex: 1,
    padding: '11px 8px',
    fontSize: 12,
    fontWeight: 600,
    letterSpacing: '0.04em',
    color: 'var(--ink-soft)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderBottom: '2px solid transparent',
    position: 'relative',
  },
  tabActive: {
    color: 'var(--copper)',
    borderBottom: '2px solid var(--copper)',
  },
  tabBadge: {
    background: 'var(--copper)',
    color: 'white',
    fontSize: 10,
    padding: '1px 6px',
    borderRadius: 8,
    fontWeight: 700,
    marginLeft: 2,
  },
  main: { padding: '12px 14px', maxWidth: 720, margin: '0 auto' },
  toolbar: {
    display: 'flex',
    gap: 8,
    marginBottom: 10,
  },
  searchWrap: { flex: 1, position: 'relative' },
  searchIcon: {
    position: 'absolute',
    left: 11,
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'var(--ink-soft)',
    pointerEvents: 'none',
  },
  search: {
    width: '100%',
    padding: '10px 12px 10px 34px',
    background: 'var(--bg-elev)',
    border: '1px solid var(--line-strong)',
    borderRadius: 9,
    fontSize: 14,
  },
  filter: {
    padding: '10px 10px',
    background: 'var(--bg-elev)',
    border: '1px solid var(--line-strong)',
    borderRadius: 9,
    fontSize: 13,
    fontWeight: 500,
  },
  expandRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '4px 4px 12px',
  },
  routeLabel: {
    fontFamily: 'var(--font-display)',
    fontSize: 11,
    letterSpacing: '0.18em',
    color: 'var(--ink-soft)',
  },
  linkBtn: {
    fontSize: 12,
    color: 'var(--copper)',
    fontWeight: 600,
    padding: 0,
  },
  cityCard: {
    background: 'var(--bg-elev)',
    border: '1px solid var(--line)',
    borderRadius: 12,
    marginBottom: 8,
    overflow: 'hidden',
    boxShadow: 'var(--shadow-sm)',
  },
  cityHeader: {
    width: '100%',
    padding: '13px 14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    textAlign: 'left',
  },
  cityLeft: { display: 'flex', alignItems: 'center', gap: 8 },
  cityName: {
    fontFamily: 'var(--font-serif)',
    fontSize: 17,
    fontWeight: 700,
    color: 'var(--ink)',
  },
  cityMeta: { display: 'flex', gap: 6 },
  metaPill: {
    fontSize: 11,
    background: 'rgba(26, 20, 16, 0.05)',
    color: 'var(--ink-light)',
    padding: '3px 8px',
    borderRadius: 10,
    fontWeight: 500,
    letterSpacing: '0.02em',
  },
  acctList: {
    listStyle: 'none',
    margin: 0,
    padding: 0,
    borderTop: '1px solid var(--line)',
  },
  acctRow: {
    width: '100%',
    padding: '12px 14px',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    textAlign: 'left',
    borderBottom: '1px solid var(--line)',
  },
  acctName: {
    fontSize: 14.5,
    fontWeight: 600,
    color: 'var(--ink)',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  noDetailsDot: {
    display: 'inline-block',
    width: 6,
    height: 6,
    borderRadius: 3,
    background: 'var(--ink-soft)',
    opacity: 0.4,
    marginLeft: 6,
    verticalAlign: 'middle',
  },
  acctSub: {
    fontSize: 11.5,
    color: 'var(--ink-soft)',
    marginTop: 2,
  },
  acctRight: { display: 'flex', alignItems: 'center', gap: 6 },
  cleanBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    fontSize: 11,
    padding: '3px 8px',
    borderRadius: 10,
    fontWeight: 600,
  },
  cleanBadgeOk: { background: 'rgba(107, 142, 61, 0.15)', color: 'var(--hop-deep)' },
  cleanBadgeWarn: { background: 'rgba(212, 149, 56, 0.18)', color: '#8a5d10' },
  cleanBadgeStale: { background: 'rgba(184, 97, 45, 0.18)', color: 'var(--copper-deep)' },
  cleanBadgeNone: { background: 'rgba(26, 20, 16, 0.06)', color: 'var(--ink-soft)' },
  woBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 3,
    fontSize: 10.5,
    background: 'var(--stout)',
    color: 'var(--amber)',
    padding: '3px 7px',
    borderRadius: 10,
    fontWeight: 700,
  },
  empty: {
    textAlign: 'center',
    padding: '36px 20px',
    color: 'var(--ink-soft)',
    fontSize: 14,
    fontStyle: 'italic',
  },
  backBtn: {
    fontSize: 13,
    color: 'var(--ink-light)',
    fontWeight: 500,
    marginBottom: 10,
    padding: '4px 0',
  },
  acctHeaderCard: {
    background: 'var(--bg-elev)',
    border: '1px solid var(--line)',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    boxShadow: 'var(--shadow-sm)',
  },
  acctCity: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    fontSize: 11,
    color: 'var(--ink-soft)',
    fontWeight: 600,
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  },
  acctTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: 24,
    fontWeight: 700,
    margin: '4px 0 6px',
    lineHeight: 1.15,
    color: 'var(--ink)',
  },
  acctRepLine: {
    fontSize: 12.5,
    color: 'var(--ink-light)',
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  cleanBanner: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '11px 13px',
    borderRadius: 10,
    fontSize: 13,
    marginBottom: 12,
  },
  bannerOk: { background: 'rgba(107, 142, 61, 0.12)', color: 'var(--hop-deep)' },
  bannerWarn: { background: 'rgba(212, 149, 56, 0.15)', color: '#7d5510' },
  bannerStale: { background: 'rgba(184, 97, 45, 0.15)', color: 'var(--copper-deep)' },
  bannerNone: { background: 'rgba(26, 20, 16, 0.05)', color: 'var(--ink-soft)' },
  actionRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
  },
  primaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '10px 14px',
    background: 'var(--copper)',
    color: 'white',
    borderRadius: 9,
    fontSize: 13.5,
    fontWeight: 600,
    boxShadow: '0 1px 0 rgba(0,0,0,0.1) inset, 0 1px 3px rgba(184, 97, 45, 0.3)',
  },
  secondaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '10px 14px',
    background: 'var(--bg)',
    color: 'var(--ink)',
    border: '1px solid var(--line-strong)',
    borderRadius: 9,
    fontSize: 13.5,
    fontWeight: 600,
  },
  ghostBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    padding: '8px 12px',
    color: 'var(--ink-light)',
    fontSize: 13,
    fontWeight: 500,
    borderRadius: 8,
  },
  dangerBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '8px 14px',
    background: '#b54520',
    color: 'white',
    borderRadius: 8,
    fontSize: 13,
    fontWeight: 600,
  },
  statusChipPending: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '10px 13px',
    background: 'rgba(212, 149, 56, 0.18)',
    color: '#7d5510',
    borderRadius: 9,
    fontSize: 13,
    fontWeight: 600,
  },
  statusChipApproved: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '10px 13px',
    background: 'rgba(107, 142, 61, 0.18)',
    color: 'var(--hop-deep)',
    borderRadius: 9,
    fontSize: 13,
    fontWeight: 600,
  },
  woForm: {
    marginTop: 14,
    padding: 14,
    background: 'var(--bg)',
    borderRadius: 10,
    border: '1px solid var(--line)',
    animation: 'slideUp 0.2s ease',
  },
  woFormTitle: {
    fontWeight: 600,
    fontSize: 14,
    marginBottom: 10,
    color: 'var(--ink)',
  },
  textarea: {
    width: '100%',
    padding: 10,
    background: 'var(--bg-elev)',
    border: '1px solid var(--line-strong)',
    borderRadius: 8,
    fontSize: 13.5,
    resize: 'vertical',
    fontFamily: 'var(--font-body)',
  },
  priorityBtn: {
    padding: '7px 12px',
    background: 'var(--bg-elev)',
    border: '1px solid var(--line-strong)',
    borderRadius: 8,
    fontSize: 12.5,
    fontWeight: 500,
    color: 'var(--ink-light)',
  },
  priorityNormalActive: {
    background: 'var(--ink)',
    color: 'white',
    borderColor: 'var(--ink)',
  },
  priorityUrgentActive: {
    background: '#b54520',
    color: 'white',
    borderColor: '#b54520',
  },
  woFormHint: {
    fontSize: 11.5,
    color: 'var(--ink-soft)',
    marginTop: 10,
    fontStyle: 'italic',
  },
  sectionCard: {
    background: 'var(--bg-elev)',
    border: '1px solid var(--line)',
    borderRadius: 12,
    padding: '14px 16px',
    marginBottom: 12,
    boxShadow: 'var(--shadow-sm)',
  },
  sectionHead: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: 16,
    fontWeight: 700,
    margin: 0,
    color: 'var(--ink)',
  },
  lineCount: {
    fontFamily: 'var(--font-body)',
    fontSize: 12,
    color: 'var(--ink-soft)',
    fontWeight: 500,
    marginLeft: 4,
  },
  editBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    padding: '6px 10px',
    fontSize: 12,
    fontWeight: 500,
    color: 'var(--copper)',
    background: 'rgba(184, 97, 45, 0.08)',
    borderRadius: 6,
  },
  linesTable: { display: 'flex', flexDirection: 'column', gap: 4 },
  lineRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '10px 11px',
    borderRadius: 8,
    background: 'var(--bg)',
  },
  lineRowPerm: { borderLeft: '3px solid var(--hop)' },
  lineRowRot: { borderLeft: '3px solid var(--amber)' },
  lineItem: {
    fontSize: 13,
    fontWeight: 500,
    color: 'var(--ink)',
    lineHeight: 1.35,
  },
  lineStats: {
    fontSize: 11,
    color: 'var(--ink-soft)',
    marginTop: 2,
  },
  permTag: {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.05em',
    color: 'var(--hop-deep)',
    background: 'rgba(107, 142, 61, 0.15)',
    padding: '3px 7px',
    borderRadius: 5,
  },
  rotTag: {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.05em',
    color: '#7d5510',
    background: 'rgba(212, 149, 56, 0.2)',
    padding: '3px 7px',
    borderRadius: 5,
  },
  lineInput: {
    flex: 1,
    padding: '7px 9px',
    border: '1px solid var(--line-strong)',
    borderRadius: 6,
    background: 'var(--bg-elev)',
    fontSize: 12.5,
  },
  lineSelect: {
    padding: '7px 8px',
    border: '1px solid var(--line-strong)',
    borderRadius: 6,
    background: 'var(--bg-elev)',
    fontSize: 12,
    fontWeight: 500,
  },
  removeBtn: {
    padding: 7,
    color: '#b54520',
    background: 'rgba(181, 69, 32, 0.08)',
    borderRadius: 6,
  },
  addLineBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    padding: '10px',
    fontSize: 13,
    color: 'var(--copper)',
    fontWeight: 600,
    background: 'transparent',
    border: '1px dashed var(--line-strong)',
    borderRadius: 8,
    marginTop: 4,
  },
  addInlineBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    padding: '6px 11px',
    fontSize: 12,
    fontWeight: 600,
    color: 'white',
    background: 'var(--copper)',
    borderRadius: 6,
    boxShadow: '0 1px 2px rgba(184, 97, 45, 0.3)',
  },
  // ---- Add Line Modal ----
  fieldHint: {
    fontSize: 10.5,
    color: 'var(--ink-soft)',
    fontStyle: 'italic',
    marginTop: 3,
    letterSpacing: '0.01em',
  },
  suggestionList: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    marginTop: 4,
    background: 'var(--bg-elev)',
    border: '1px solid var(--line-strong)',
    borderRadius: 9,
    boxShadow: '0 4px 16px rgba(26, 20, 16, 0.12)',
    maxHeight: 220,
    overflowY: 'auto',
    zIndex: 10,
  },
  suggestion: {
    display: 'block',
    width: '100%',
    padding: '9px 12px',
    textAlign: 'left',
    fontSize: 13,
    fontWeight: 500,
    color: 'var(--ink)',
    borderBottom: '1px solid var(--line)',
    background: 'transparent',
  },
  sizeGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 6,
  },
  sizeBtn: {
    padding: '10px 6px',
    background: 'var(--bg)',
    border: '1.5px solid var(--line)',
    borderRadius: 8,
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--ink-light)',
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  },
  sizeBtnActive: {
    background: 'var(--stout)',
    color: 'var(--amber)',
    borderColor: 'var(--stout)',
  },
  typeBtn: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '12px 12px',
    background: 'var(--bg)',
    border: '1.5px solid var(--line)',
    borderRadius: 9,
    color: 'var(--ink-light)',
    textAlign: 'left',
  },
  typeBtnPermActive: {
    background: 'rgba(107, 142, 61, 0.12)',
    borderColor: 'var(--hop)',
    color: 'var(--hop-deep)',
  },
  typeBtnRotActive: {
    background: 'rgba(212, 149, 56, 0.18)',
    borderColor: 'var(--amber)',
    color: '#7d5510',
  },
  linePreview: {
    padding: '11px 13px',
    background: 'rgba(184, 97, 45, 0.06)',
    border: '1px solid rgba(184, 97, 45, 0.15)',
    borderRadius: 9,
  },
  linePreviewLabel: {
    fontSize: 10.5,
    fontWeight: 700,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: 'var(--ink-soft)',
    marginBottom: 6,
  },
  linePreviewRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '8px 11px',
    background: 'var(--bg-elev)',
    borderRadius: 6,
  },
  // ---- Account Details ----
  detailsEmpty: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '14px',
    background: 'var(--bg)',
    borderRadius: 8,
    color: 'var(--ink-soft)',
    fontSize: 13,
    fontStyle: 'italic',
  },
  detailsGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  detailRow: {
    display: 'flex',
    gap: 11,
    padding: '11px 4px',
    alignItems: 'flex-start',
    borderBottom: '1px solid var(--line)',
    textDecoration: 'none',
    color: 'inherit',
  },
  detailLink: {
    cursor: 'pointer',
  },
  detailIcon: {
    color: 'var(--ink-soft)',
    flexShrink: 0,
    marginTop: 2,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: 600,
    color: 'var(--ink)',
    lineHeight: 1.3,
  },
  detailMeta: {
    fontSize: 11.5,
    color: 'var(--ink-soft)',
    marginTop: 2,
  },
  detailNotes: {
    fontSize: 13,
    color: 'var(--ink-light)',
    marginTop: 4,
    whiteSpace: 'pre-wrap',
    lineHeight: 1.4,
  },
  detailUpdated: {
    fontSize: 10.5,
    color: 'var(--ink-soft)',
    fontStyle: 'italic',
    textAlign: 'right',
    paddingTop: 8,
    letterSpacing: '0.02em',
  },
  hoursTable: {
    marginTop: 6,
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  hoursRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: 12.5,
    padding: '2px 0',
  },
  hoursDay: {
    fontWeight: 600,
    color: 'var(--ink-light)',
    fontSize: 11.5,
    letterSpacing: '0.05em',
    width: 38,
  },
  hoursTime: {
    color: 'var(--ink-light)',
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
    fontSize: 12,
  },
  detailsEditGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
  },
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  fieldLabel: {
    fontSize: 11.5,
    fontWeight: 600,
    color: 'var(--ink-light)',
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 5,
  },
  field: {
    padding: '9px 11px',
    background: 'var(--bg)',
    border: '1px solid var(--line-strong)',
    borderRadius: 8,
    fontSize: 14,
    color: 'var(--ink)',
    width: '100%',
  },
  hoursPresets: {
    display: 'flex',
    gap: 6,
    flexWrap: 'wrap',
    marginBottom: 4,
  },
  presetBtn: {
    padding: '5px 10px',
    fontSize: 11.5,
    fontWeight: 500,
    background: 'rgba(184, 97, 45, 0.08)',
    color: 'var(--copper)',
    borderRadius: 14,
  },
  hoursEditTable: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
    marginTop: 4,
  },
  hoursEditRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  hoursEditDay: {
    fontSize: 12,
    fontWeight: 700,
    color: 'var(--ink-light)',
    letterSpacing: '0.05em',
    width: 36,
    flexShrink: 0,
  },
  hoursEditInput: {
    flex: 1,
    padding: '7px 10px',
    background: 'var(--bg)',
    border: '1px solid var(--line-strong)',
    borderRadius: 7,
    fontSize: 13,
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  },
  // ---- Complete Service Modal ----
  modalOverlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(26, 20, 16, 0.55)',
    backdropFilter: 'blur(2px)',
    zIndex: 200,
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
    animation: 'fadeIn 0.15s ease',
  },
  modal: {
    background: 'var(--bg-elev)',
    width: '100%',
    maxWidth: 540,
    maxHeight: '92vh',
    borderRadius: '16px 16px 0 0',
    boxShadow: '0 -8px 32px rgba(26, 20, 16, 0.25)',
    overflowY: 'auto',
    animation: 'slideUpModal 0.25s cubic-bezier(.16,1,.3,1)',
  },
  modalHeader: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    padding: '20px 20px 14px',
    borderBottom: '1px solid var(--line)',
    position: 'sticky',
    top: 0,
    background: 'var(--bg-elev)',
    zIndex: 2,
  },
  modalEyebrow: {
    fontSize: 10.5,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    fontWeight: 700,
    color: 'var(--copper)',
    marginBottom: 4,
  },
  modalTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: 22,
    fontWeight: 700,
    margin: 0,
    color: 'var(--ink)',
    lineHeight: 1.15,
  },
  modalSub: {
    fontSize: 12.5,
    color: 'var(--ink-soft)',
    marginTop: 3,
  },
  modalClose: {
    padding: 8,
    color: 'var(--ink-soft)',
    borderRadius: 8,
    background: 'rgba(26, 20, 16, 0.05)',
  },
  modalBody: {
    padding: '18px 20px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  serviceTypeGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 8,
  },
  serviceTypeBtn: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    padding: '14px 10px',
    background: 'var(--bg)',
    border: '1.5px solid var(--line)',
    borderRadius: 10,
    color: 'var(--ink-light)',
  },
  serviceTypeBtnActive: {
    background: 'rgba(184, 97, 45, 0.1)',
    borderColor: 'var(--copper)',
    color: 'var(--copper-deep)',
  },
  modalActions: {
    display: 'flex',
    gap: 8,
    justifyContent: 'flex-end',
    marginTop: 4,
  },
  modalActionsCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    marginTop: 4,
  },
  primaryBtnLg: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: '14px 18px',
    background: 'var(--copper)',
    color: 'white',
    borderRadius: 10,
    fontSize: 14.5,
    fontWeight: 600,
    boxShadow: '0 1px 0 rgba(0,0,0,0.1) inset, 0 1px 4px rgba(184, 97, 45, 0.3)',
  },
  secondaryBtnSm: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    padding: '7px 12px',
    background: 'transparent',
    color: 'var(--ink-light)',
    borderRadius: 7,
    fontSize: 12,
    fontWeight: 500,
    border: '1px solid var(--line-strong)',
  },
  secondaryBtnLg: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: '13px 18px',
    background: 'var(--bg)',
    border: '1px solid var(--line-strong)',
    borderRadius: 10,
    fontSize: 14,
    fontWeight: 600,
    color: 'var(--ink)',
  },
  ghostBtnLg: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '12px 18px',
    color: 'var(--ink-light)',
    fontSize: 13.5,
    fontWeight: 500,
    borderRadius: 8,
  },
  notifyHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '10px 12px',
    background: 'rgba(184, 97, 45, 0.08)',
    borderRadius: 8,
    color: 'var(--copper-deep)',
  },
  recipientList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  recipientRow: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 10,
    padding: '10px 12px',
    background: 'var(--bg)',
    border: '1px solid var(--line)',
    borderRadius: 9,
  },
  recipientLabel: {
    fontSize: 12.5,
    fontWeight: 600,
    color: 'var(--ink)',
    marginBottom: 4,
  },
  recipientEmailInput: {
    width: '100%',
    padding: '5px 8px',
    background: 'var(--bg-elev)',
    border: '1px solid var(--line)',
    borderRadius: 6,
    fontSize: 12.5,
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  },
  recipientWarn: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 8,
    padding: '11px 12px',
    background: 'rgba(212, 149, 56, 0.15)',
    color: '#7d5510',
    fontSize: 12.5,
    borderRadius: 8,
  },
  checkbox: {
    width: 20,
    height: 20,
    border: '2px solid var(--line-strong)',
    borderRadius: 5,
    background: 'var(--bg-elev)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    flexShrink: 0,
    marginTop: 1,
  },
  checkboxChecked: {
    background: 'var(--copper)',
    borderColor: 'var(--copper)',
  },
  emailPreview: {
    background: 'var(--bg)',
    border: '1px solid var(--line)',
    borderRadius: 10,
    padding: 12,
    fontSize: 12,
  },
  emailPreviewHeader: {
    fontSize: 10.5,
    fontWeight: 700,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: 'var(--ink-soft)',
    marginBottom: 8,
  },
  emailPreviewSubject: {
    fontSize: 13,
    color: 'var(--ink)',
    marginBottom: 10,
    paddingBottom: 10,
    borderBottom: '1px dashed var(--line)',
  },
  emailPreviewBody: {
    fontSize: 11.5,
    color: 'var(--ink-light)',
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
    whiteSpace: 'pre-wrap',
    margin: 0,
    lineHeight: 1.5,
    maxHeight: 200,
    overflowY: 'auto',
  },
  modalHint: {
    fontSize: 11.5,
    color: 'var(--ink-soft)',
    fontStyle: 'italic',
    lineHeight: 1.45,
    padding: '10px 12px',
    background: 'rgba(26, 20, 16, 0.03)',
    borderRadius: 8,
  },
  woReferenceCard: {
    background: 'rgba(184, 97, 45, 0.06)',
    border: '1px solid rgba(184, 97, 45, 0.2)',
    borderRadius: 9,
    padding: '10px 12px',
  },
  // ---- Daily Report ----
  reportHeader: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 14,
    flexWrap: 'wrap',
  },
  reportDate: {
    fontSize: 13.5,
    color: 'var(--ink-light)',
    fontWeight: 500,
    marginTop: -8,
  },
  reportSummary: {
    display: 'flex',
    background: 'var(--bg-elev)',
    border: '1px solid var(--line)',
    borderRadius: 12,
    padding: '16px 8px',
    marginBottom: 12,
    boxShadow: 'var(--shadow-sm)',
  },
  reportSummaryStat: {
    flex: 1,
    textAlign: 'center',
  },
  reportTechs: {
    fontSize: 12.5,
    color: 'var(--ink-light)',
    padding: '10px 12px',
    background: 'rgba(184, 97, 45, 0.06)',
    borderRadius: 8,
    marginBottom: 14,
  },
  reportSection: {
    background: 'var(--bg-elev)',
    border: '1px solid var(--line)',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    boxShadow: 'var(--shadow-sm)',
  },
  reportSectionHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 9,
    paddingBottom: 10,
    marginBottom: 10,
    borderBottom: '1px solid var(--line)',
  },
  reportSectionTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: 16,
    fontWeight: 700,
    color: 'var(--ink)',
    flex: 1,
  },
  reportSectionCount: {
    fontSize: 12,
    fontWeight: 700,
    background: 'var(--stout)',
    color: 'var(--amber)',
    padding: '3px 10px',
    borderRadius: 11,
    letterSpacing: '0.02em',
  },
  reportEntries: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  reportEntry: {
    padding: '10px 12px',
    background: 'var(--bg)',
    borderRadius: 9,
    borderLeft: '3px solid var(--copper)',
  },
  reportEntryHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  reportEntryAccount: {
    fontSize: 14,
    fontWeight: 700,
    color: 'var(--ink)',
    lineHeight: 1.25,
  },
  reportEntryMeta: {
    fontSize: 11.5,
    color: 'var(--ink-soft)',
    marginTop: 3,
  },
  reportEntryTime: {
    fontSize: 11,
    fontFamily: 'ui-monospace, monospace',
    color: 'var(--ink-soft)',
    background: 'var(--bg-elev)',
    padding: '2px 7px',
    borderRadius: 5,
    flexShrink: 0,
  },
  reportEntryNotes: {
    fontSize: 12.5,
    color: 'var(--ink-light)',
    fontStyle: 'italic',
    marginTop: 8,
    paddingLeft: 8,
    borderLeft: '2px solid var(--line-strong)',
    lineHeight: 1.45,
  },
  reportEntryFooter: {
    fontSize: 11,
    color: 'var(--ink-soft)',
    marginTop: 6,
  },
  reportFooter: {
    textAlign: 'center',
    fontSize: 11,
    color: 'var(--ink-soft)',
    padding: '18px 0 4px',
    fontStyle: 'italic',
  },
  historyList: { listStyle: 'none', margin: 0, padding: 0 },
  historyItem: {
    display: 'flex',
    gap: 10,
    padding: '10px 4px',
    borderBottom: '1px solid var(--line)',
    alignItems: 'flex-start',
  },
  viewTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: 22,
    fontWeight: 700,
    margin: '4px 0 14px',
    color: 'var(--ink)',
  },
  subTabs: {
    display: 'flex',
    gap: 4,
    marginBottom: 14,
    background: 'var(--bg-elev)',
    padding: 4,
    borderRadius: 10,
    border: '1px solid var(--line)',
  },
  subTab: {
    flex: 1,
    padding: '8px 6px',
    fontSize: 12.5,
    fontWeight: 600,
    color: 'var(--ink-soft)',
    borderRadius: 7,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  subTabActive: {
    background: 'var(--ink)',
    color: 'var(--bg-elev)',
  },
  subTabCount: {
    fontSize: 10,
    background: 'rgba(255,255,255,0.2)',
    padding: '1px 5px',
    borderRadius: 6,
  },
  woCard: {
    background: 'var(--bg-elev)',
    border: '1px solid var(--line)',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    boxShadow: 'var(--shadow-sm)',
  },
  woTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 8,
  },
  woAccount: {
    fontFamily: 'var(--font-serif)',
    fontSize: 16,
    fontWeight: 700,
    color: 'var(--ink)',
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  woMeta: {
    fontSize: 11.5,
    color: 'var(--ink-soft)',
    marginTop: 2,
  },
  urgentTag: {
    fontSize: 9.5,
    fontWeight: 800,
    letterSpacing: '0.08em',
    color: 'white',
    background: '#b54520',
    padding: '2px 6px',
    borderRadius: 4,
  },
  woStatus: { flexShrink: 0 },
  statusPending: {
    display: 'inline-flex', alignItems: 'center', gap: 4,
    fontSize: 11, fontWeight: 600,
    background: 'rgba(212, 149, 56, 0.18)',
    color: '#7d5510',
    padding: '3px 8px', borderRadius: 10,
  },
  statusApproved: {
    display: 'inline-flex', alignItems: 'center', gap: 4,
    fontSize: 11, fontWeight: 600,
    background: 'rgba(107, 142, 61, 0.18)',
    color: 'var(--hop-deep)',
    padding: '3px 8px', borderRadius: 10,
  },
  statusCompleted: {
    display: 'inline-flex', alignItems: 'center', gap: 4,
    fontSize: 11, fontWeight: 600,
    background: 'rgba(42, 31, 23, 0.12)',
    color: 'var(--stout)',
    padding: '3px 8px', borderRadius: 10,
  },
  statusDeclined: {
    display: 'inline-flex', alignItems: 'center', gap: 4,
    fontSize: 11, fontWeight: 600,
    background: 'rgba(181, 69, 32, 0.15)',
    color: '#8a3a18',
    padding: '3px 8px', borderRadius: 10,
  },
  woNote: {
    fontSize: 14,
    color: 'var(--ink)',
    lineHeight: 1.4,
    padding: '8px 11px',
    background: 'var(--bg)',
    borderRadius: 7,
    borderLeft: '3px solid var(--copper)',
    margin: '6px 0 10px',
  },
  woFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  woAuditLine: {
    marginTop: 8,
    paddingTop: 8,
    borderTop: '1px dashed var(--line)',
    fontSize: 11.5,
    color: 'var(--ink-soft)',
    fontStyle: 'italic',
  },
  woActions: {
    display: 'flex',
    gap: 8,
    marginTop: 12,
    justifyContent: 'flex-end',
  },
  declineInput: {
    width: '100%',
    padding: 9,
    border: '1px solid var(--line-strong)',
    borderRadius: 7,
    fontSize: 13,
    background: 'var(--bg)',
  },
  // ---- Brands view ----
  brandSummary: {
    display: 'flex',
    background: 'var(--bg-elev)',
    border: '1px solid var(--line)',
    borderRadius: 12,
    padding: '14px 8px',
    marginBottom: 12,
    boxShadow: 'var(--shadow-sm)',
  },
  summaryStat: {
    flex: 1,
    textAlign: 'center',
  },
  summaryNum: {
    fontFamily: 'var(--font-display)',
    fontSize: 28,
    lineHeight: 1,
    letterSpacing: '0.02em',
  },
  summaryLabel: {
    fontSize: 10,
    color: 'var(--ink-soft)',
    fontWeight: 600,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    marginTop: 5,
  },
  summaryDivider: {
    width: 1,
    background: 'var(--line)',
    margin: '4px 0',
  },
  brandControls: {
    display: 'flex',
    gap: 8,
    marginBottom: 10,
  },
  brandControlGroup: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    background: 'var(--bg-elev)',
    border: '1px solid var(--line-strong)',
    borderRadius: 9,
    padding: '0 10px',
  },
  controlLabel: {
    fontSize: 11.5,
    color: 'var(--ink-soft)',
    fontWeight: 500,
    whiteSpace: 'nowrap',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
  },
  filterSm: {
    flex: 1,
    padding: '9px 0',
    background: 'transparent',
    border: 'none',
    fontSize: 12.5,
    fontWeight: 600,
    color: 'var(--ink)',
  },
  statusChipRow: {
    display: 'flex',
    gap: 6,
    marginBottom: 12,
    overflowX: 'auto',
    WebkitOverflowScrolling: 'touch',
    paddingBottom: 2,
  },
  statusChip: {
    padding: '6px 12px',
    fontSize: 12,
    fontWeight: 600,
    background: 'var(--bg-elev)',
    border: '1px solid var(--line-strong)',
    borderRadius: 18,
    color: 'var(--ink-light)',
    whiteSpace: 'nowrap',
    flexShrink: 0,
  },
  statusChipActive: {
    background: 'var(--ink)',
    color: 'var(--bg-elev)',
    borderColor: 'var(--ink)',
  },
  brandCard: {
    background: 'var(--bg-elev)',
    border: '1px solid var(--line)',
    borderRadius: 12,
    marginBottom: 8,
    overflow: 'hidden',
    boxShadow: 'var(--shadow-sm)',
  },
  brandHeader: {
    width: '100%',
    padding: '13px 14px',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    textAlign: 'left',
  },
  brandName: {
    fontFamily: 'var(--font-display)',
    fontSize: 17,
    letterSpacing: '0.05em',
    color: 'var(--ink)',
    lineHeight: 1.1,
  },
  brandMeta: {
    fontSize: 11.5,
    color: 'var(--ink-soft)',
    marginTop: 4,
  },
  brandStatusBlock: {
    display: 'flex',
    alignItems: 'center',
  },
  brandStatusBadge: {
    fontSize: 11,
    fontWeight: 700,
    padding: '4px 10px',
    borderRadius: 11,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 3,
    whiteSpace: 'nowrap',
  },
  brandBody: {
    borderTop: '1px solid var(--line)',
    background: 'var(--bg)',
  },
  brandPlacementRow: {
    width: '100%',
    padding: '10px 14px',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    textAlign: 'left',
    borderBottom: '1px solid var(--line)',
  },
  brandDot: {
    width: 7, height: 7,
    borderRadius: 4,
    flexShrink: 0,
  },
  brandPlacementAccount: {
    fontSize: 13.5,
    fontWeight: 600,
    color: 'var(--ink)',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  brandPlacementCity: {
    fontWeight: 500,
    color: 'var(--ink-soft)',
    fontSize: 12,
  },
  brandPlacementItem: {
    fontSize: 11,
    color: 'var(--ink-soft)',
    marginTop: 2,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  brandPlacementRight: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    flexShrink: 0,
  },
  activityList: { listStyle: 'none', margin: 0, padding: 0 },
  activityItem: {
    display: 'flex',
    gap: 11,
    padding: '12px 4px',
    borderBottom: '1px solid var(--line)',
    alignItems: 'flex-start',
  },
  activityDot: {
    width: 26, height: 26,
    borderRadius: 13,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
    marginTop: 1,
  },
  toast: {
    position: 'fixed',
    bottom: 20,
    left: '50%',
    transform: 'translateX(-50%)',
    background: 'var(--stout)',
    color: 'var(--bg-elev)',
    padding: '12px 18px',
    borderRadius: 11,
    fontSize: 13.5,
    fontWeight: 500,
    boxShadow: '0 8px 24px rgba(42, 31, 23, 0.3)',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    zIndex: 100,
    animation: 'slideUp 0.25s ease',
    maxWidth: '90vw',
  },
  toastError: { background: '#8a3a18' },
};
