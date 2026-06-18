document.addEventListener('DOMContentLoaded', () => {

    // --- CONFIGURAÇÕES DE DADOS (Cardápio e Preços) ---
    // Estrutura de dados com ID, Categoria, Nome, Preço e Quantidade Mínima (para salgados)
    const menuData = [
        // Porções de Batata Frita
        { id: 'b1', category: "Porções de batata frita na hora", name: "Batata tradicional porção média", price: 10.00 },
        { id: 'b2', category: "Porções de batata frita na hora", name: "Porção tradicional grande (acompanha molho rosé, queijo ralado + mussarela)", price: 20.00 },
        { id: 'b3', category: "Porções de batata frita na hora", name: "Batata c/queijo Porção média", price: 15.00 },
        { id: 'b4', category: "Porções de batata frita na hora", name: "Batata c/queijo Porção grande (acompanha queijo, molho rosé + mussarela)", price: 20.00 },
        { id: 'b5', category: "Porções de batata frita na hora", name: "Combo: Batata c/queijo mussarela + 5 coxinhas pequena porção média (acompanha molho rosé, queijo ralado + mussarela)", price: 20.00 },
        { id: 'b6', category: "Porções de batata frita na hora", name: "Combo: Batata c/queijo mussarela + 5 coxinhas pequena porção Grande (acompanha molho rosé, queijo ralado + mussarela)", price: 25.00 },
        { id: 'b7', category: "Porções de batata frita na hora", name: "Batata com calabresa Porção média (acompanha molho rosé, queijo ralado + mussarela)", price: 15.00 },
        { id: 'b8', category: "Porções de batata frita na hora", name: "Batata com calabresa Porção grande (acompanha molho rosé, queijo ralado + mussarela)", price: 20.00 },
        { id: 'b9', category: "Porções de batata frita na hora", name: "Batata com calabresa + 5 coxinhas pequena porção média (acompanha molho rosé e queijo ralado + mussarela)", price: 20.00 },
        { id: 'b10', category: "Porções de batata frita na hora", name: "Batata com calabresa + 5 coxinhas pequena porção Grande (acompanha molho rosé e queijo ralado + mussarela)", price: 25.00 },
        { id: 'b11', category: "Porções de batata frita na hora", name: "Batata com beicom porção média (acompanha molho rosé, queijo ralado + mussarela)", price: 15.00 },
        { id: 'b12', category: "Porções de batata frita na hora", name: "Batata com beicom porção grande (acompanha molho rosé, queijo ralado + mussarela)", price: 20.00 },
        { id: 'b13', category: "Porções de batata frita na hora", name: "Porção media + 5 coxinhas pequena (acompanha molho rose, queijo ralado + mussarela ralado)", price: 20.00 },
        { id: 'b14', category: "Porções de batata frita na hora", name: "Porção Grande + 5 coxinhas (acompanha molho rose, queijo ralado + mussarela ralado)", price: 25.00 },
        { id: 'b15', category: "Porções de batata frita na hora", name: "Porção Média com charque (acompanha molho rose, queijo ralado e mussarela)", price: 20.00 },
        { id: 'b16', category: "Porções de batata frita na hora", name: "Porção Grande com charque (acompanha molho rose, queijo ralado e mussarela)", price: 30.00 },
        { id: 'b17', category: "Porções de batata frita na hora", name: "Combo: Porção Grande de batata com charque, queijo, calabresa, beicom (acompanha molho rosé + queijo ralado e queijo mussarela)", price: 40.00 },
        { id: 'b18', category: "Porções de batata frita na hora", name: "Combo: Batata com charque, queijo, beicom e calabresa + 1 refrigerante 350ml + 5 coxinha pequena (acompanha o molho rosé)", price: 50.00 },
        
        // Bebidas e Sucos
        { id: 's1', category: "Bebidas e Sucos", name: "Suco 200ml goiaba", price: 2.00 },
        { id: 's2', category: "Bebidas e Sucos", name: "Suco 200ml maracujá", price: 2.00 },
        { id: 'r1', category: "Bebidas e Sucos", name: "Refrigerante lata 350ml Guaraná", price: 6.00 },
        { id: 'r2', category: "Bebidas e Sucos", name: "Refrigerante lata 350ml Fanta laranja", price: 6.00 },
        
        // Salgados
        { id: 'salg1', category: "Salgados (sabores carne, frango e queijo com presunto)", name: "Coxinha pequena (entregas a partir de 10 unidades)", price: 1.00, min: 10 },
        { id: 'salg2', category: "Salgados (sabores carne, frango e queijo com presunto)", name: "Salgado médio (entregas a partir de 5 unidades)", price: 2.00, min: 5 },
        { id: 'salg3', category: "Salgados (sabores carne, frango e queijo com presunto)", name: "Enrolado (entregas a partir de 5 unidades)", price: 2.00, min: 5 },
        
        // Encomendas (Não tem controle de quantidade, é uma nota)
        { id: 'enc1', category: "Salgados (sabores carne, frango e queijo com presunto)", name: "Cento de salgados para festas", price: 100.00, isSpecial: true },
    ];
    
    const numeroWhatsapp = '5591920004353';

    // --- ELEMENTOS DO DOM ---
    const chatMessages = document.getElementById('chat-messages');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const quickRepliesContainer = document.getElementById('quick-replies');
    const confirmOrderBtn = document.getElementById('confirm-order-btn');
    const backgroundMusic = document.getElementById('background-music'); 
    const menuContentContainer = document.getElementById('menu-content-container');
    const addOrderMenuBtn = document.getElementById('add-order-menu-btn');


    // --- ESTADO DO CHAT E PEDIDO ---
    let currentStep = 'ask_name';
    let orderDetails = {
        name: '',
        address: '',
        items: [] 
    };
    
    // --- FUNÇÕES DO CHAT ---

    const addMessage = (text, sender, htmlContent = false) => {
        const messageElement = document.createElement('div');
        messageElement.classList.add('chat-message', sender);
        
        if (htmlContent) {
            messageElement.innerHTML = text;
        } else {
            messageElement.innerHTML = text.replace(/\n/g, '<br>'); 
        }
        
        chatMessages.appendChild(messageElement);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return messageElement;
    };

    const clearQuickReplies = () => {
        quickRepliesContainer.innerHTML = '';
    };

    const showQuickReplies = (replies) => {
        clearQuickReplies();
        replies.forEach(replyText => {
            const replyBtn = document.createElement('button');
            replyBtn.classList.add('quick-reply-btn');
            replyBtn.textContent = replyText;
            replyBtn.addEventListener('click', () => {
                userInput.value = replyText;
                handleUserInput();
            });
            quickRepliesContainer.appendChild(replyBtn);
        });
    };

    const handleUserInput = (text, isFromButton = false) => {
        const inputText = text || userInput.value.trim();
        if (inputText === '' && !isFromButton) return; 

        if (inputText !== '' && !isFromButton) { 
            addMessage(inputText, 'user');
        }
        
        userInput.value = ''; 
        clearQuickReplies(); 
        playBackgroundMusic(); 
        setTimeout(() => processStep(inputText, isFromButton), 500);
    };

    // --- LÓGICA DE CART ---

    // Função para renderizar o menu com os controles de quantidade
    const renderMenu = () => {
        let currentCategory = '';
        let menuHTML = '';

        menuData.forEach(item => {
            if (item.category !== currentCategory) {
                if (currentCategory !== '') {
                    menuHTML += `</ul>`;
                }
                menuHTML += `<h3>${item.category}</h3><ul>`;
                currentCategory = item.category;
            }

            const quantity = (orderDetails.items.find(i => i.id === item.id) || { quantity: 0 }).quantity;
            const minQty = item.min || 1; 
            const isSpecial = item.isSpecial; 

            const formattedPrice = item.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

            menuHTML += `
                <li class="menu-item" data-id="${item.id}">
                    <div class="item-info">
                        <span class="name">${item.name}</span>
                        <span class="price">${formattedPrice}</span>
                    </div>
                    ${isSpecial ? 
                        `<div class="item-quantity-control"><span class="special-note">Consultar via Chat/Zap</span></div>`
                        :
                        `<div class="item-quantity-control">
                            <button class="menu-quantity-btn decrease-btn" data-id="${item.id}" data-change="-1">-</button>
                            <input type="number" class="menu-quantity-input" data-id="${item.id}" value="${quantity}" min="${minQty}" readonly>
                            <button class="menu-quantity-btn increase-btn" data-id="${item.id}" data-change="1">+</button>
                        </div>`
                    }
                </li>
            `;
            
            if (menuData.indexOf(item) === menuData.length - 1) {
                menuHTML += `</ul>`;
            }
        });

        menuContentContainer.innerHTML = menuHTML;
        addMenuEventListeners();
    };

    // Função para adicionar event listeners aos botões do menu
    const addMenuEventListeners = () => {
        document.querySelectorAll('.menu-quantity-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const itemId = e.currentTarget.getAttribute('data-id');
                const change = parseInt(e.currentTarget.getAttribute('data-change'), 10);
                
                updateCart(itemId, change);
            });
        });
    };
    
    // Função principal para atualizar o carrinho
    const updateCart = (itemId, change) => {
        const itemData = menuData.find(item => item.id === itemId);
        if (!itemData) return;
        
        const cartItemIndex = orderDetails.items.findIndex(item => item.id === itemId);
        const inputElement = document.querySelector(`.menu-quantity-input[data-id="${itemId}"]`);
        
        const minQty = itemData.min || 1;
        let currentQuantity = (cartItemIndex !== -1) ? orderDetails.items[cartItemIndex].quantity : 0;
        let newQuantity = currentQuantity + change;
        
        // Lógica de Quantidade
        if (change === 1) {
            if (currentQuantity === 0) {
                newQuantity = minQty;
            } else {
                newQuantity = currentQuantity + 1;
            }
        } else if (change === -1) {
            if (currentQuantity === minQty) {
                newQuantity = 0;
            } else if (currentQuantity > minQty) {
                newQuantity = currentQuantity - 1;
            } else if (currentQuantity === 0) {
                 newQuantity = 0;
            }
        }
        
        newQuantity = Math.max(0, newQuantity);

        // Atualiza a estrutura de dados (orderDetails.items)
        if (newQuantity > 0) {
            if (cartItemIndex !== -1) {
                orderDetails.items[cartItemIndex].quantity = newQuantity;
            } else {
                orderDetails.items.push({ 
                    id: itemId, 
                    name: itemData.name, 
                    quantity: newQuantity,
                    price: itemData.price 
                });
            }
        } else {
            if (cartItemIndex !== -1) {
                // Remove do carrinho se a quantidade for 0
                orderDetails.items.splice(cartItemIndex, 1);
            }
        }
        
        // Atualiza o input no DOM
        if (inputElement) {
            inputElement.value = newQuantity;
        }
        
        // Se a etapa atual for 'final_confirmation', atualiza o resumo do pedido no chat
        if (currentStep === 'final_confirmation') {
            showOrderSummary(true); 
        }
    };
    
    // Processa cada etapa da conversa
    const processStep = (userInputText, isFromButton) => {
        document.getElementById('chat-input-container').classList.add('hidden');
        confirmOrderBtn.classList.add('hidden');

        switch (currentStep) {
            case 'ask_name':
                // Se o usuário digitou algo e estamos na etapa de pedir o nome, assume que é o nome
                if (userInputText && !isFromButton) {
                    orderDetails.name = userInputText;
                    addMessage(`Obrigado, ${orderDetails.name}! Agora, qual o endereço para entrega?`, 'bot');
                    document.getElementById('chat-input-container').classList.remove('hidden'); 
                    currentStep = 'ask_address';
                    break;
                }
                // Se foi disparado por um botão ou entrada vazia, e o nome não foi dado, volta a pedir nome
                if (!orderDetails.name) {
                    addMessage('Para que eu possa registrar seu pedido, qual o seu nome?', 'bot');
                    document.getElementById('chat-input-container').classList.remove('hidden');
                    break;
                }

            case 'ask_address':
                // Se o usuário digitou algo e estamos na etapa de pedir o endereço, assume que é o endereço
                if (userInputText && !isFromButton) {
                    orderDetails.address = userInputText;
                    addMessage(`Endereço confirmado! 👋 Por favor, use o botão "Finalizar Pedido" aqui no chat.`, 'bot');
                    showQuickReplies(['Finalizar Pedido']);
                    currentStep = 'selecting_items';
                    break;
                }
                // Se foi disparado por um botão ou entrada vazia, e o endereço não foi dado, volta a pedir endereço
                if (!orderDetails.address) {
                    addMessage(`Para que eu possa calcular a entrega, qual o endereço completo?`, 'bot');
                    document.getElementById('chat-input-container').classList.remove('hidden');
                    break;
                }

            case 'selecting_items':
                if (userInputText.toLowerCase().includes('finalizar')) {
                    // 1. Verifica se há itens no carrinho
                    if (orderDetails.items.length === 0) {
                        addMessage('Seu carrinho está vazio. Por favor, selecione os itens no cardápio antes de finalizar.', 'bot');
                        showQuickReplies(['Finalizar Pedido']);
                        return;
                    }
                    
                    // 2. Verifica se falta nome/endereço (O NOVO FLUXO)
                    if (!orderDetails.name || !orderDetails.address) {
                        addMessage('Perfeito! Já vi seus itens, mas para continuar, preciso de mais algumas informações.', 'bot');
                        
                        if (!orderDetails.name) {
                            addMessage('Para começar, qual o seu nome?', 'bot');
                            document.getElementById('chat-input-container').classList.remove('hidden');
                            currentStep = 'ask_name';
                        } else if (!orderDetails.address) {
                            addMessage(`Obrigado, ${orderDetails.name}! Agora, qual o endereço para entrega?`, 'bot');
                            document.getElementById('chat-input-container').classList.remove('hidden');
                            currentStep = 'ask_address';
                        }
                        return; 
                    }

                    // 3. Se tudo estiver OK, mostra o resumo
                    if (!isFromButton) { 
                        addMessage('Perfeito! Seu pedido está quase pronto. Por favor, confira os itens abaixo.', 'bot');
                    }
                    showOrderSummary();
                    currentStep = 'final_confirmation';

                } else {
                    addMessage('Selecione os itens no cardápio e clique em "Finalizar Pedido" quando terminar.', 'bot');
                    showQuickReplies(['Finalizar Pedido']);
                }
                break;

            case 'final_confirmation':
                 addMessage('Para finalizar, clique no botão "Confirmar e Enviar Pedido" abaixo. Se precisar alterar algo, use os botões do cardápio.', 'bot');
                 confirmOrderBtn.classList.remove('hidden'); 
                 break;
        }
    };

    // Mostra o resumo do pedido e o botão de confirmação
    const showOrderSummary = (isUpdate = false) => {
        if (isUpdate) {
            const oldSummaries = document.querySelectorAll('.chat-message.bot.summary');
            if (oldSummaries.length > 0) {
                oldSummaries[oldSummaries.length - 1].remove();
            }
        }
        
        let summary = 'Resumo do Pedido:\n\n'; 
        let total = 0;
        
        orderDetails.items.forEach(item => {
            const subtotal = item.quantity * item.price;
            total += subtotal;
            const formattedSubtotal = subtotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
            summary += `- ${item.quantity}x ${item.name} (${formattedSubtotal})\n`;
        });
        
        const formattedTotal = total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        
        // ADICIONA AS INFORMAÇÕES DO CLIENTE AO RESUMO
        summary += `\n*Cliente:* ${orderDetails.name || '(Aguardando nome)'}`;
        summary += `\n*Endereço:* ${orderDetails.address || '(Aguardando endereço)'}`;
        summary += `\n\n*Total Estimado:* ${formattedTotal} (O valor final será confirmado via WhatsApp)`;

        const messageElement = addMessage(summary, 'bot');
        messageElement.classList.add('summary'); 

        if (orderDetails.name && orderDetails.address) {
            confirmOrderBtn.classList.remove('hidden');
        }
    };

    // Gera a mensagem final e envia para o WhatsApp
    const sendOrderToWhatsApp = () => {
        let total = 0;
        
        let itemsList = '';
        orderDetails.items.forEach(item => {
            const subtotal = item.quantity * item.price;
            total += subtotal;
            itemsList += `\n${item.quantity}x ${item.name} - R$ ${subtotal.toFixed(2).replace('.', ',')}`;
        });

        const formattedTotal = total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        
        let message = `*NOVO PEDIDO - PINHEIRO DOCES E SALGADOS*`;
        message += `\n\n*Cliente:* ${orderDetails.name}`;
        message += `\n*Endereço:* ${orderDetails.address}`;
        message += `\n\n*ITENS PEDIDOS:*${itemsList}`;
        message += `\n\n*Total Estimado:* ${formattedTotal}`;
        message += `\n\n*Aguardando confirmação!*`;

        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${numeroWhatsapp}?text=${encodedMessage}`;

        window.open(whatsappUrl, '_blank');
    };

    // Function to play background music
    const playBackgroundMusic = () => {
        if (backgroundMusic.paused) { 
            backgroundMusic.muted = false; 
            backgroundMusic.play().then(() => {
                // Music playing successfully
            }).catch(e => {
                // Autoplay prevented
            });
        }
    };
    
    // COMPORTAMENTO ATUALIZADO: Rola para o chat e dispara a finalização do pedido
    const finalizeOrderFromMenu = () => {
        const chatSection = document.getElementById('chat-section');
        chatSection.scrollIntoView({ behavior: 'smooth' });
        
        // 1. Verifica se tem itens no carrinho
        if (orderDetails.items.length === 0) {
             addMessage('Por favor, selecione os itens desejados no cardápio antes de clicar em "Adicionar Pedido".', 'bot');
             currentStep = 'selecting_items';
             return;
        }

        // 2. Se já tem itens, verifica o estado do pedido
        if (currentStep === 'ask_name' || currentStep === 'ask_address') {
             // Se estiver no início, informa para digitar o nome para continuar
             addMessage('Ótimo! Pedido no carrinho. Por favor, digite seu "nome" na caixa de texto abaixo para continuar.', 'bot');
             document.getElementById('chat-input-container').classList.remove('hidden');
        } else if (currentStep === 'selecting_items' || currentStep === 'final_confirmation') {
            // Se já tiver nome/endereço ou estiver na etapa de seleção com itens, simula o clique em "Finalizar Pedido"
            addMessage('Pedido adicionado! Por favor, confira o resumo abaixo e finalize.', 'bot');
            handleUserInput('Finalizar Pedido', true); 
        }
    };

    // --- EVENT LISTENERS E INICIALIZAÇÃO ---
    sendBtn.addEventListener('click', () => handleUserInput(null, false));
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleUserInput(null, false);
        }
    });
    confirmOrderBtn.addEventListener('click', sendOrderToWhatsApp);
    addOrderMenuBtn.addEventListener('click', finalizeOrderFromMenu); 

    // Adiciona o renderMenu após o DOM ser carregado
    renderMenu();

    // Listeners for audio
    document.addEventListener('click', playBackgroundMusic, { once: true });
    document.addEventListener('scroll', playBackgroundMusic, { once: true });
    userInput.addEventListener('focus', playBackgroundMusic, { once: true });
    
    // --- INICIA O CHAT (Mensagem de instrução removida) ---
    setTimeout(() => {
        addMessage('Olá! Sou a assistente virtual da Pinheiro Doces e Salgados. 🍟', 'bot');
        setTimeout(() => {
        }, 800);
    }, 500);

});