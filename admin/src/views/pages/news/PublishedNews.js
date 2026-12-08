import React, { useEffect, useState } from 'react'
import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
  CFormInput,
  CFormLabel,
  CForm,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CButton,
  CPagination,
  CPaginationItem,
} from '@coreui/react'
import { cilTrash, cilPencil } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import setting from '../../../setting.json'
import secureLocalStorage from 'react-secure-storage'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const PublishedNews = () => {
  const [newsList, setNewsList] = useState([])
  const navigate = useNavigate()
  const [searchText, setSearchText] = useState('')
  const [userList, setUserList] = useState([])



  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [totalNews, setTotalNews] = useState(0)
  const [loading, setLoading] = useState(true)
  const [reloadKey, setReloadKey] = useState(0)

  const itemsPerPage = 30

  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedAuthor, setSelectedAuthor] = useState('')

  const [categoryList, setCategoryList] = useState([])

  const loginInfo = JSON.parse(secureLocalStorage.getItem('logininfo') || '{}')

  const userRole = loginInfo.role || ''



  const postPermission = String(
    loginInfo?.user?.post_permission ??
    loginInfo?.post_permission ??
    ''
  ).trim()

  console.log('User role from storage:', userRole)

  const token = loginInfo?.token

  const currentUserId = String(
    loginInfo?.user?.id ||
    loginInfo?.user?._id ||
    ''
  )

  useEffect(() => {
    const controller = new AbortController()

    setLoading(true)

    const fetchNews = async () => {
      try {
        if (!token) {
          throw new Error('Login session expired')
        }

        const params = new URLSearchParams({
          lang: 'hi',
          page: String(currentPage),
          limit: String(itemsPerPage),
          recent: '1',
        })

        // Search filter
        if (searchText.trim()) {
          params.set('search', searchText.trim())
        }

        // Category filter
        if (selectedCategory) {
          params.set('category', selectedCategory)
        }

        // Author filter
        if (String(userRole) === '3') {
          if (!currentUserId) {
            throw new Error('User ID is missing')
          }

          params.set('author', currentUserId)
        } else if (selectedAuthor) {
          params.set('author', selectedAuthor)
        }

        // Date filters
        if (fromDate) {
          params.set('fromDate', fromDate)
        }

        if (toDate) {
          params.set('toDate', toDate)
        }

        const res = await fetch(
          `${setting.api}/api/news/getAllNews?${params.toString()}`,
          {
            method: 'GET',
            headers: {
              Authorization: 'Bearer ' + token,
            },
            signal: controller.signal,
          },
        )

        const result = await res.json()

        if (controller.signal.aborted) return

        if (!res.ok || !result.status) {
          throw new Error(
            result.message || 'Failed to load news'
          )
        }

        setNewsList(
          Array.isArray(result.data) ? result.data : []
        )

        setTotalNews(Number(result.total) || 0)
        setTotalPages(Number(result.totalPages) || 0)

        // Correct page after deleting the last item
        if (result.page && result.page !== currentPage) {
          setCurrentPage(Number(result.page))
        }
      } catch (error) {
        if (controller.signal.aborted) return

        console.error('Error fetching news:', error)

        setNewsList([])
        setTotalNews(0)
        setTotalPages(0)

        toast.error(error.message || 'Unable to load news')
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    // Avoid excessive API calls while typing
    const timer = setTimeout(fetchNews, 300)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [
    currentPage,
    searchText,
    selectedCategory,
    selectedAuthor,
    fromDate,
    toDate,
    userRole,
    currentUserId,
    token,
    reloadKey,
  ])

  const fetchCategories = async () => {
    const res = await fetch(setting.api + '/api/categories/getAllCategory')
    const data = await res.json()

    if (data.success) {
      setCategoryList(data.data)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  const allUserList = async () => {
    await fetch(setting.api + '/api/users/getAllUser', {
      method: 'GET',
      mode: 'cors',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + JSON.parse(secureLocalStorage.getItem('logininfo')).token,
      },
    })
      .then((response) => response.json())
      .then((u) => {
        if (u.status == false) {
          // secureLocalStorage.clear();
          navigate('/login')
        } else {
          setUserList(u.data)
        }
      })
  }

  useEffect(() => {
    allUserList()
  }, [])

  const getUserName = (id) => {
    console.log(id)
    const user = userList.find((c) => String(c.id) === String(id))
    return user ? user.name : 'N/A'
  }

  const handleEdit = (news) => {
    navigate(`/UpdateNews/${news._id}`)
  }

  function handleDelete(id) {
    var ans = confirm('Are you sure For Delete?')
    console.log(ans)

    if (ans == true) {
      deleteNews(id)
    }
  }

  // const deleteNews = async (id) => {
  //   try {
  //     const response = await fetch(`${setting.api}/api/news/deleteNews/${id}`, {
  //       method: 'DELETE',
  //       headers: {
  //         'Content-Type': 'application/json',
  //       },
  //     })

  //     const data = await response.json()
  //     fetchNews()

  //     if (data.status === true) {
  //       setNewsList((prev) => prev.filter((item) => item._id !== id))

  //       toast.success('News deleted successfully')
  //     } else {
  //       toast.error(data.message || 'Delete failed')
  //     }
  //   } catch (error) {
  //     toast.error('Something went wrong')
  //   }
  // }


  const deleteNews = async (id) => {
    try {
      const response = await fetch(
        `${setting.api}/api/news/deleteNews/${id}`,
        {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + token,
          },
        },
      )

      const data = await response.json()

      if (response.ok && data.status === true) {
        toast.success('News deleted successfully')

        // Reload current page from backend
        setReloadKey((previous) => previous + 1)
      } else {
        toast.error(data.message || 'Delete failed')
      }
    } catch (error) {
      console.error('Delete news error:', error)
      toast.error('Something went wrong')
    }
  }

  const paginatedItems = newsList

  return (
    <CCard className="shadow-sm border-0 rounded-4">
      <CCardHeader className="bg-dark text-white fw-bold px-4 py-3 shadow-sm">
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0">
            <i className="bi bi-play-circle-fill me-2 text-danger"></i> Published News
          </h5>
        </div>
      </CCardHeader>

      <CCardBody>
        <CForm className="mb-4">
          <CRow className="g-3">
            <CCol md={3}>
              <CFormInput
                type="date"
                value={fromDate}
                onChange={(e) => {
                  setFromDate(e.target.value)
                  setCurrentPage(1)
                }}
              />
            </CCol>

            <CCol md={3}>
              <CFormInput type="date" value={toDate} onChange={(e) => {
                setToDate(e.target.value)
                setCurrentPage(1)
              }} />
            </CCol>

            <CCol md={3}>
              <select
                className="form-select"
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value)
                  setCurrentPage(1)
                }}
              >
                <option value="">All Categories</option>

                {categoryList.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </CCol>

            <CCol md={3}>
              <select
                className="form-select"
                disabled={String(userRole) === '3'}
                value={selectedAuthor}
                onChange={(e) => {
                  setSelectedAuthor(e.target.value)
                  setCurrentPage(1)
                }}
              >
                <option value="">All Authors</option>

                {userList.map((user) => (
                  <option key={user._id} value={user._id}>
                    {user.name}
                  </option>
                ))}
              </select>
            </CCol>

            <CCol md={12}>
              <CFormInput
                placeholder="Search by Title"
                value={searchText}
                onChange={(e) => {
                  setSearchText(e.target.value)
                  setCurrentPage(1)
                }}
              />
            </CCol>
          </CRow>
        </CForm>

        <div className="d-flex justify-content-between align-items-center mb-3">
          <span className="fw-semibold">
            Total News: {totalNews}
          </span>

          <span className="text-muted small">
            {loading
              ? 'Loading...'
              : totalNews > 0
                ? `Showing ${(currentPage - 1) * itemsPerPage + 1}
           - ${Math.min(
                  currentPage * itemsPerPage,
                  totalNews
                )} of ${totalNews}`
                : 'Showing 0 news'}
          </span>
        </div>

        <CTable align="middle" hover responsive bordered>
          <CTableHead color="light">
            <CTableRow>
              <CTableHeaderCell scope="col">#</CTableHeaderCell>
              <CTableHeaderCell scope="col">Title</CTableHeaderCell>
              <CTableHeaderCell scope="col">Category</CTableHeaderCell>
              <CTableHeaderCell scope="col">Author</CTableHeaderCell>
              <CTableHeaderCell scope="col">Date & Time</CTableHeaderCell>
              <CTableHeaderCell>Views</CTableHeaderCell>
              <CTableHeaderCell scope="col">Action</CTableHeaderCell>
            </CTableRow>
          </CTableHead>
          <CTableBody>

            {loading && (
              <CTableRow>
                <CTableDataCell
                  colSpan={7}
                  className="text-center py-5"
                >
                  <div
                    className="spinner-border text-primary"
                    role="status"
                  />

                  <div className="mt-2">
                    Loading news...
                  </div>
                </CTableDataCell>
              </CTableRow>
            )}

            {!loading && paginatedItems.length === 0 && (
              <CTableRow>
                <CTableDataCell
                  colSpan={7}
                  className="text-center py-5 text-muted"
                >
                  No published news found
                </CTableDataCell>
              </CTableRow>
            )}

            {!loading && paginatedItems.map((news, index) => {
              const actualIndex = (currentPage - 1) * itemsPerPage + index
              return (
                <CTableRow key={news._id}>
                  <CTableDataCell>{actualIndex + 1}</CTableDataCell>

                  <CTableDataCell>
                    <a
                      href={`https://bharat19express.com/${news.categories?.[0]?.slug}/${news.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        textDecoration: 'none',
                        color: '#0d6efd',
                        fontWeight: '500',
                        cursor: 'pointer',
                      }}
                    >
                      {news.title}
                    </a>
                  </CTableDataCell>
                  {/* <CTableDataCell>{news.title}</CTableDataCell> */}

                  <CTableDataCell>
                    {news.categories && news.categories.length > 0
                      ? news.categories.map((cat) => cat.name).join(', ')
                      : '-'}
                  </CTableDataCell>

                  <CTableDataCell> {news.author?.name || 'N/A'}</CTableDataCell>

                  <CTableDataCell>
                    {new Date(news.createdAt).toLocaleString('en-IN', {
                      timeZone: 'Asia/Kolkata',
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                      hour12: true,
                    })}
                  </CTableDataCell>

                  <CTableDataCell>{news.views || 0}</CTableDataCell>


                  <CTableDataCell>
                    {postPermission !== '1' && (
                      <CButton
                        size="sm"
                        color="primary"
                        className="rounded-pill px-3 shadow-sm fw-semibold"
                        onClick={() => handleEdit(news)}
                      >
                        <CIcon icon={cilPencil} /> Edit
                      </CButton>
                    )}

                    {String(userRole) === '1' && (
                      <CButton
                        size="sm"
                        color="danger"
                        className="rounded-pill px-3 shadow-sm fw-semibold"
                        onClick={() => handleDelete(news._id)}
                      >
                        <CIcon icon={cilTrash} /> Delete
                      </CButton>
                    )}

                  </CTableDataCell>
                </CTableRow>
              )
            })}
          </CTableBody>
        </CTable>

        {totalPages > 1 && (
          <div className="d-flex justify-content-center mt-4">
            <CPagination align="center">

              {/* Previous Button */}

              <CPaginationItem
                disabled={loading || currentPage <= 1}
                onClick={() => {
                  if (!loading && currentPage > 1) {
                    setCurrentPage((prev) => prev - 1)
                  }
                }}
              >
                Previous
              </CPaginationItem>

              {/* Dynamic Page Numbers */}

              {Array.from(
                { length: totalPages },
                (_, i) => i + 1
              )
                .filter(
                  (page) =>
                    page === 1 ||
                    page === totalPages ||
                    (
                      page >= currentPage - 2 &&
                      page <= currentPage + 2
                    )
                )
                .map((page, idx, arr) => (
                  <React.Fragment key={page}>

                    {idx > 0 && page - arr[idx - 1] > 1 && (
                      <CPaginationItem disabled>
                        ...
                      </CPaginationItem>
                    )}

                    <CPaginationItem
                      active={currentPage === page}
                      disabled={loading}
                      onClick={() => {
                        if (!loading) {
                          setCurrentPage(page)
                        }
                      }}
                    >
                      {page}
                    </CPaginationItem>

                  </React.Fragment>
                ))}

              {/* Next Button */}

              <CPaginationItem
                disabled={
                  loading ||
                  currentPage >= totalPages
                }
                onClick={() => {
                  if (
                    !loading &&
                    currentPage < totalPages
                  ) {
                    setCurrentPage((prev) => prev + 1)
                  }
                }}
              >
                Next
              </CPaginationItem>

            </CPagination>
          </div>
        )}
      </CCardBody>
    </CCard>
  )
}

export default PublishedNews
