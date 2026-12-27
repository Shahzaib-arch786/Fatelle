// Add an official link for any book here: "book-id": "https://..."
const gutenberg = (id) => `https://www.gutenberg.org/ebooks/${id}`;

// Paste each link between the quotes. An empty link shows "Find a copy".
export const links = {
  // Peer-e-Kamil by Umera Ahmed
  "peer-e-kamil": "https://www.taleem360.com/peer-e-kamil-novel-pdf-by-umera-ahmed",
  // Aab-e-Hayat by Umera Ahmed
  "aab-e-hayat": "https://www.taleem360.com/aab-e-hayat-novel-pdf-by-umera-ahmad",
  // Jannat Kay Pattay by Nimra Ahmed
  "jannat-kay-pattay": "https://www.taleem360.com/jannat-ke-pattay-novel-by-nimra-ahmad-pdf",
  // Mushaf by Nimra Ahmed
  "mushaf": "https://www.rekhta.org/ebooks/mushaf-nimra-ahmad-ebooks",
  // Namal by Nimra Ahmed
  "namal": "https://drive.google.com/file/d/1_c35wzJGJ5fYnpizqMk5n1pZRC0gwbC8/view",
  // Haalim by Nimra Ahmed
  "haalim": "https://drive.google.com/file/d/1NX2J-tiAhNg6wcCwtnQnNlChlEkpXhnV/view",
  // Amar Bail by Umera Ahmed
  "amar-bail": "https://drive.google.com/file/d/1LtgaWKjg6wKeA2KXfrSVnOO0UyboTDcI/view",
  // Mala by Nimra Ahmed
  "mala": "https://drive.google.com/file/d/1372bzparo671HiC46ykPVeqO_Nx1n_3E/view",
  // Jasoosi Duniya by Ibn-e-Safi
  "jasoosi-duniya": "https://www.rekhta.org/ebooks/jasoosi-duniya-unknown-author-ebooks",
  // Devta by Mohiuddin Nawab
  "devta": "https://www.rekhta.org/ebooks/devta-part-001-mohiuddin-nawab-ebooks",
  // Abdullah by Hashim Nadeem
  "abdullah": "https://drive.google.com/file/d/1sHTbLvqAldes49YExW9ntbMQe8JNk8xl/view",
  // Aangan by Khadija Mastoor
  "aangan": "",
  // Raja Gidh by Bano Qudsia
  "raja-gidh": "https://www.rekhta.org/ebooks/aangan-khadija-mastoor-ebooks",
  // Udaas Naslain by Abdullah Hussain
  "udaas-naslain": "https://www.rekhta.org/ebooks/udas-naslein-abdullah-husain-ebooks",
  // Khuda Ki Basti by Shaukat Siddiqui
  "khuda-ki-basti": "https://www.rekhta.org/ebooks/khuda-ki-basti-shaukat-siddiqui-ebooks-3",
  // Pride and Prejudice by Jane Austen
  "pride-and-prejudice": "https://www.gutenberg.org/cache/epub/1342/pg1342-images.html",
  // The Notebook by Nicholas Sparks
  "the-notebook": "https://visaldiary.wordpress.com/wp-content/uploads/2011/05/the-notebook.pdf",
  // The Love Hypothesis by Ali Hazelwood
  "the-love-hypothesis": "https://bdebooks.com/en/books/the-love-hypothesis-by-ali-hazelwood-e67d44/read/#pdf&page=1",
  // Better Than the Movies by Lynn Painter
  "better-than-the-movies": "https://online.fliphtml5.com/fikaz/rjec/#p=1",
  // The Fault in Our Stars by John Green
  "the-fault-in-our-stars": "https://spensabayalibrary.wordpress.com/wp-content/uploads/2016/04/the-fault-in-our-stars.pdf",
  // Eleanor & Park by Rainbow Rowell
  "eleanor-and-park": "https://static.macmillan.com/static/eleanorandpark/pdfs/eleanorpark_excerpt.pdf",
  // Jane Eyre by Charlotte Brontë
  "jane-eyre": "https://www.gutenberg.org/cache/epub/1260/pg1260-images.html",
  // Persuasion by Jane Austen
  "persuasion": "https://www.gutenberg.org/cache/epub/105/pg105-images.html",
  // Harry Potter by J.K. Rowling
  "harry-potter": "https://kvongcmehsanalibrary.wordpress.com/wp-content/uploads/2021/07/harrypotter.pdf",
  // The Hobbit by J.R.R. Tolkien
  "the-hobbit": "https://rsd2-alert-durden-reading-room.weebly.com/uploads/6/7/1/6/6716949/the_hobbit_tolkien.pdf",
  // The Cruel Prince by Holly Black
  "the-cruel-prince": "https://online.fliphtml5.com/hmsys/iqxj/#google_vignette",
  // Caraval by Stephanie Garber
  "caraval": "https://online.fliphtml5.com/kivml/bime/#google_vignette",
  // Six of Crows by Leigh Bardugo
  "six-of-crows": "https://www.fiercereads.com/wp-content/uploads/excerpts/SixofCrowsExcerpt.pdf",
  // The Night Circus by Erin Morgenstern
  "the-night-circus": "https://acciobooks.weebly.com/uploads/1/3/2/7/13279484/em_-_the_night_circus.pdf",
  // The Chronicles of Narnia by C.S. Lewis
  "the-chronicles-of-narnia": "https://mscerdasenglish.weebly.com/uploads/8/3/7/2/83721436/the_complete_chronicles_of_narnia__volumes_1-7_in_order_of_publication__1.pdf",
  // A Good Girl's Guide to Murder by Holly Jackson
  "a-good-girls-guide-to-murder": "https://www.bbc.co.uk/writers/documents/agggtm-101.pdf",
  // One of Us Is Lying by Karen M. McManus
  "one-of-us-is-lying": "https://clicklibrary.wordpress.com/wp-content/uploads/2019/01/one_of_us_is_lying_-_karen_m_mcmanus.pdf",
  // The Inheritance Games by Jennifer Lynn Barnes
  "the-inheritance-games": "https://notability.com/g/download/pdf/0zNiqLMmGErdba8Hf94DeG/The%20Inheritance%20Games%20-%20By%20Jennifer%20Lynn%20Barnes.pdf",
  // Sherlock Holmes by Arthur Conan Doyle
  "sherlock-holmes": "https://sherlock-holm.es/stories/pdf/letter/1-sided/advs.pdf",
  // The Westing Game by Ellen Raskin
  "the-westing-game": "https://online.fliphtml5.com/fazjo/gjop/#p=1",
  // Little Women by Louisa May Alcott
  "little-women": "https://www.gutenberg.org/cache/epub/514/pg514-images.html",
  // Wuthering Heights by Emily Brontë
  "wuthering-heights": "https://www.gutenberg.org/cache/epub/768/pg768-images.html",
  // Anne of Green Gables by L.M. Montgomery
  "anne-of-green-gables": "https://www.gutenberg.org/cache/epub/45/pg45-images.html",
  // The Secret Garden by Frances Hodgson Burnett
  "the-secret-garden": "https://www.gutenberg.org/cache/epub/113/pg113-images.html",
  // The Great Gatsby by F. Scott Fitzgerald
  "the-great-gatsby": "https://www.gutenberg.org/cache/epub/64317/pg64317-images.html",
  // Frankenstein by Mary Shelley
  "frankenstein": "https://www.gutenberg.org/cache/epub/84/pg84-images.html",
  // Wonder by R.J. Palacio
  "wonder": "https://www.capgeox.org/uploads/1/3/1/9/131934518/wonder.pdf",
  // The Perks of Being a Wallflower by Stephen Chbosky
  "the-perks-of-being-a-wallflower": "https://notability.com/g/download/pdf/FOBIpwwC26PSkriWHJoej/the_perks_of_being_a_wallflower_-stephen_chbosky.pdf",
  // Flipped by Wendelin Van Draanen
  "flipped": "https://ramblesofabookwormblog.wordpress.com/wp-content/uploads/2018/12/Wendelin_Van_Draanen_-_Flipped.pdf",
  // The Outsiders by S.E. Hinton
  "the-outsiders": "https://www.btboces.org/Downloads/The%20Outsiders%20Novel%20by%20SE%20Hinton.pdf",
  // Matilda by Roald Dahl
  "matilda": "https://online.pubhtml5.com/pien/nymk/#p=1",
  // The Book Thief by Markus Zusak
  "the-book-thief": "https://cdnsm5-ss3.sharpschool.com/UserFiles/Servers/Server_4204286/Image/Grade9GT--TheBookThiefMarkusZusak.pdf",
  // The Kite Runner by Khaled Hosseini
  "the-kite-runner": "https://mrsmeganparrish.weebly.com/uploads/3/8/0/5/38056115/the_kite_runner.pdf",
  // A Thousand Splendid Suns by Khaled Hosseini
  "a-thousand-splendid-suns": "https://mrsmeganparrish.weebly.com/uploads/3/8/0/5/38056115/a_thousand_splendid_sun.pdf",
  // The Nightingale by Kristin Hannah
  "the-nightingale": "https://bdebooks.com/en/books/the-nightingale-by-kristin-hannah/read/#pdf&page=1",
  // The Guernsey Literary and Potato Peel Pie Society by Mary Ann Shaffer & Annie Barrows
  "guernsey-literary-society": "https://cdn.bookey.app/files/pdf/book/en/the-guernsey-literary-and-potato-peel-pie-society.pdf",
  // The Midnight Library by Matt Haig
  "the-midnight-library": "https://online.flipbuilder.com/senjaaa/kpsg/",
  // The Alchemist by Paulo Coelho
  "the-alchemist": "https://dn710008.ca.archive.org/0/items/the-alchemist-by-paulo-coelho/The_Alchemist_by_Paulo_Coelho.pdf",
  // The Stationery Shop by Marjan Kamali
  "the-stationery-shop": "https://cdn.bookey.app/files/pdf/book/en/the-stationery-shop-of-tehran.pdf",
  // The Bookshop on the Corner by Jenny Colgan
  "the-bookshop-on-the-corner": "https://cdn.bookey.app/files/pdf/book/en/the-bookshop-on-the-corner.pdf",
  // The Secret Life of Bees by Sue Monk Kidd
  "the-secret-life-of-bees": "https://pbsreading.weebly.com/uploads/1/9/9/2/19924975/the_secret_life_of_bees.pdf",
  // Haunting Adeline by H.D. Carlton
  "haunting-adeline": "https://notability.com/g/download/pdf/2a9uo6kZt61dBcKs8D7gIv/Hunting_Adeline_-_HD_Carlton%20(highlighted).pdf",
  // Does It Hurt? by H.D. Carlton
  "does-it-hurt": "https://notability.com/g/download/pdf/VumlT6lW6i8tTR3QQ9Gcj/Does%20it%20hurt%20%F0%9D%92%B7%F0%9D%93%8E%20Hd%20carlton.pdf",
  // The Ritual by Shantel Tessier
  "the-ritual": "https://attachments.are.na/29541371/74db05d184e62ac1096776880c9ce90e.pdf?1721623029",
  // The Maddest Obsession by Danielle Lori
  "the-maddest-obsession": "https://files.addictbooks.com/wp-content/uploads/2023/04/The-Maddest-Obsession.pdf",
  // The Sweetest Oblivion by Danielle Lori
  "the-sweetest-oblivion": "https://online.fliphtml5.com/ntntu/jshv/#p=1",
  // The Predator by RuNyx
  "the-predator": "https://bdebooks.com/en/books/the-predator/read/#pdf&page=1",
  // The Reaper by RuNyx
  "the-reaper": "https://bdebooks.com/en/books/the-reaper-melissa-k-roehrich/read/#pdf&page=1",
  // Corrupt by Penelope Douglas
  "corrupt": "https://bdebooks.com/en/books/douglas-penelope-corrupt-penelope-douglas/read/#pdf&page=1",
  // Punk 57 by Penelope Douglas
  "punk-57": "https://notability.com/g/28EIacqw81iNLFte2_18ue",
  // Vicious by L.J. Shen
  "vicious": "https://online.anyflip.com/kiqeh/bfjy/mobile/index.html",
  // The Darkest Temptation by Danielle Lori
  "the-darkest-temptation": "https://cdn.bookey.app/files/pdf/book/en/the-darkest-temptation.pdf",
  // The Danger You Know by Lily White
  "the-danger-you-know": "https://cdn.bookey.app/files/pdf/book/en/the-danger-you-know.pdf",
  // Butcher & Blackbird by Brynne Weaver
  "butcher-and-blackbird": "https://www.penguin.de/content/edition/excerpts_extended/Leseprobe_978-3-453-42996-3.pdf",
  // Mindf*ck Series by S.T. Abby
  "mindf-ck-series": "https://img1.wsimg.com/blobby/go/89c7b94c-c3f5-47c7-8c90-2d2bf872a4dc/downloads/The%20Risk_%20(Mindf_ck%20Series%20Book%20-%20S.T.%20Abby.pdf?ver=1702141851491",
};