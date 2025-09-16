import { useState } from 'react'
import { useParams } from 'react-router'

import {
  DadosRestaurante,
  MenuItem,
  getDescription
} from '../../Components/CardRestaurants'
import Product from '../../Components/Product'
import { Close, List, Modal, ModalContainer, ModalContent } from './styles'

import closeIcon from '../../Assets/images/close 1.png'
import { useDispatch } from 'react-redux'
import { add, open } from '../../store/reducers/cart'
import { formataPreco } from '../../Components/Cart'

import { useGetCurrentRestQuery } from '../../services/api'

type ModalState = {
  isVisible: boolean
}

const ProductList = () => {
  const { id } = useParams<{ id: string }>()
  const dispatch = useDispatch()

  const [modal, setModal] = useState<ModalState>({ isVisible: false })
  const [selectedProduct, setSelectedProduct] = useState<MenuItem>()

  // 🔹 Substituindo fetch por RTK Query
  const { data: currentRest, isLoading, error } = useGetCurrentRestQuery(id!)

  const addToCart = () => {
    if (!selectedProduct) return
    dispatch(add(selectedProduct))
    dispatch(open())
    setModal({ isVisible: false })
  }

  const openModal = (product: MenuItem) => {
    setSelectedProduct(product)
    setModal({ isVisible: true })
  }

  if (isLoading) return <h3>Carregando...</h3>
  if (error || !currentRest) return <h3>Erro ao carregar os dados</h3>

  return (
    <>
      <div className="container">
        <List>
          {currentRest.cardapio?.map((item) => (
            <li key={item.id} onClick={() => openModal(item)}>
              <Product
                foto={item.foto}
                nome={item.nome}
                descricao={getDescription(item.descricao)}
                id={item.id}
              />
            </li>
          ))}
        </List>
      </div>

      {selectedProduct && (
        <Modal className={modal.isVisible ? 'active' : ''}>
          <ModalContent className="container">
            <ModalContainer>
              <img src={selectedProduct.foto} alt={selectedProduct.nome} />
              <div>
                <h4>{selectedProduct.nome}</h4>
                <p>{selectedProduct.descricao}</p>
                <span>{selectedProduct.porcao}</span>
                <button onClick={addToCart}>
                  Adicionar ao carrinho {formataPreco(selectedProduct.preco)}
                </button>
              </div>
            </ModalContainer>
            <Close
              src={closeIcon}
              alt="fechar"
              onClick={() => setModal({ isVisible: false })}
            />
          </ModalContent>
          <div
            className="overlay"
            onClick={() => setModal({ isVisible: false })}
          />
        </Modal>
      )}
    </>
  )
}

export default ProductList
