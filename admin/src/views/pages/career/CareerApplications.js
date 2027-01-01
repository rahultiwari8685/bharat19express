// import React, { useEffect, useState } from 'react'

// import {
//   CCard,
//   CCardBody,
//   CCardHeader,
//   CTable,
//   CTableBody,
//   CTableDataCell,
//   CTableHead,
//   CTableHeaderCell,
//   CTableRow,
//   CButton,
//   CPagination,
//   CPaginationItem,
//   CFormInput,
//   CFormSelect,
//   CSpinner,
//   CAlert,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
// } from '@coreui/react'

// import setting from '../../../setting.json'
// import secureLocalStorage from 'react-secure-storage'

// const API = `${setting.api.replace(/\/+$/, '')}/api/careers/admin/applications`

// const itemsPerPage = 10

// const statuses = [
//   'pending',
//   'reviewing',
//   'shortlisted',
//   'selected',
//   'rejected',
// ]

// const statusColors = {
//   pending: 'warning',
//   reviewing: 'info',
//   shortlisted: 'primary',
//   selected: 'success',
//   rejected: 'danger',
// }

// const positionNames = {
//   'state-bureau-chief': 'State Bureau Chief',
//   'division-incharge': 'Division Incharge',
//   'district-bureau-chief': 'District Bureau Chief',
//   'district-reporter': 'District Reporter',
//   'tehsil-reporter': 'Tehsil Reporter',
//   'block-reporter': 'Block Reporter',
//   'rural-reporter': 'Rural Reporter',
//   'video-reporter': 'Video Reporter',
//   'freelance-writer': 'Freelance Writer',
//   photojournalist: 'Photojournalist',
//   stringer: 'Stringer',
//   anchor: 'Anchor',
//   cameraman: 'Cameraman',
// }

// const qualificationNames = {
//   '10th': '10th (High School)',
//   '12th': '12th (Intermediate)',
//   diploma: 'ITI / Diploma',
//   graduate: 'Graduation',
//   postgraduate: 'Post Graduation',
//   phd: 'Ph.D.',
//   other: 'Other',
// }


// const formatDate = (value) => {
//   if (!value) return '-'

//   const date = new Date(value)

//   if (Number.isNaN(date.getTime())) return '-'

//   return date.toLocaleString('en-IN', {
//     timeZone: 'Asia/Kolkata',
//     day: '2-digit',
//     month: 'short',
//     year: 'numeric',
//     hour: '2-digit',
//     minute: '2-digit',
//     hour12: true,
//   })
// }

// const getAdminToken = () => {
//   const storedLogin =
//     secureLocalStorage.getItem('logininfo')

//   const loginInfo =
//     typeof storedLogin === 'string'
//       ? JSON.parse(storedLogin)
//       : storedLogin

//   const token = loginInfo?.token

//   if (!token) {
//     throw new Error(
//       'Please log in as administrator'
//     )
//   }

//   return token
// }

// const apiRequest = async (url, options = {}) => {
//   const token = getAdminToken()

//   const response = await fetch(url, {
//     ...options,

//     headers: {
//       'Content-Type': 'application/json',
//       Authorization: `Bearer ${token}`,
//     },
//   })

//   const result = await response
//     .json()
//     .catch(() => null)

//   if (!response.ok || !result?.success) {
//     throw new Error(
//       result?.message ||
//       `Request failed: ${response.status}`
//     )
//   }

//   return result
// }

// const getValidLink = (value) => {
//   if (!value) return ''

//   try {
//     const url = new URL(value)

//     return ['http:', 'https:'].includes(url.protocol)
//       ? url.href
//       : ''
//   } catch {
//     return ''
//   }
// }


// const ApplicantPhoto = ({ application }) => {
//   const [photoUrl, setPhotoUrl] = useState('')
//   const [photoLoading, setPhotoLoading] = useState(false)
//   const [photoError, setPhotoError] = useState('')

//   const applicationId = application?._id
//   const hasPhoto = application?.hasPhoto

//   useEffect(() => {
//     setPhotoUrl('')
//     setPhotoError('')
//     setPhotoLoading(false)

//     if (!applicationId || !hasPhoto) return

//     const controller = new AbortController()

//     let objectUrl = ''

//     const fetchPhoto = async () => {
//       try {
//         setPhotoLoading(true)

//         const token = getAdminToken()

//         const response = await fetch(
//           `${API}/${applicationId}/photo`,
//           {
//             method: 'GET',

//             cache: 'no-store',

//             signal: controller.signal,

//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         )

//         if (!response.ok) {
//           throw new Error(
//             'Unable to load applicant photograph'
//           )
//         }

//         const blob = await response.blob()

//         if (controller.signal.aborted) return

//         objectUrl = URL.createObjectURL(blob)

//         setPhotoUrl(objectUrl)

//       } catch (error) {
//         if (!controller.signal.aborted) {
//           setPhotoError(error.message)
//         }

//       } finally {
//         if (!controller.signal.aborted) {
//           setPhotoLoading(false)
//         }
//       }
//     }

//     fetchPhoto()

//     return () => {
//       controller.abort()

//       if (objectUrl) {
//         URL.revokeObjectURL(objectUrl)
//       }
//     }

//   }, [applicationId, hasPhoto])

//   return (
//     <div className="text-center mb-4">

//       <div
//         className="border rounded bg-light d-flex justify-content-center align-items-center mx-auto overflow-hidden"
//         style={{
//           width: '140px',
//           height: '180px',
//         }}
//       >

//         {photoLoading ? (

//           <CSpinner
//             color="primary"
//             size="sm"
//           />

//         ) : photoUrl ? (

//           <img
//             src={photoUrl}
//             alt="Applicant passport photograph"
//             style={{
//               width: '100%',
//               height: '100%',
//               objectFit: 'contain',
//             }}
//           />

//         ) : (

//           <div className="text-muted small px-2">
//             {photoError || 'No photograph available'}
//           </div>

//         )}

//       </div>

//       <div className="fw-semibold mt-2">
//         Applicant Photograph
//       </div>

//     </div>
//   )
// }


// const CareerApplications = () => {
//   const [applications, setApplications] = useState([])

//   const [searchText, setSearchText] = useState('')
//   const [search, setSearch] = useState('')
//   const [statusFilter, setStatusFilter] = useState('')

//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [total, setTotal] = useState(0)

//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState('')
//   const [success, setSuccess] = useState('')

//   const [refreshKey, setRefreshKey] = useState(0)

//   // Details modal states
//   const [selectedId, setSelectedId] = useState('')
//   const [application, setApplication] = useState(null)
//   const [selectedStatus, setSelectedStatus] = useState('')

//   const [detailLoading, setDetailLoading] = useState(false)
//   const [detailError, setDetailError] = useState('')
//   const [saving, setSaving] = useState(false)


//   useEffect(() => {
//     const controller = new AbortController()

//     const fetchApplications = async () => {
//       try {
//         setLoading(true)
//         setError('')

//         const params = new URLSearchParams({
//           page: String(currentPage),
//           limit: String(itemsPerPage),
//           search,
//           status: statusFilter,
//         })

//         const result = await apiRequest(
//           `${API}?${params.toString()}`,
//           {
//             signal: controller.signal,
//           },
//         )

//         if (controller.signal.aborted) return

//         setApplications(result.data || [])

//         setTotal(result.pagination?.total || 0)

//         setTotalPages(
//           result.pagination?.totalPages || 1,
//         )

//         if (
//           result.pagination?.page &&
//           result.pagination.page !== currentPage
//         ) {
//           setCurrentPage(result.pagination.page)
//         }

//       } catch (err) {
//         if (!controller.signal.aborted) {
//           setError(
//             err.message ||
//             'Unable to load career applications',
//           )

//           setApplications([])
//           setTotal(0)
//           setTotalPages(1)
//         }
//       } finally {
//         if (!controller.signal.aborted) {
//           setLoading(false)
//         }
//       }
//     }

//     fetchApplications()

//     return () => controller.abort()

//   }, [currentPage, search, statusFilter, refreshKey])


//   useEffect(() => {
//     if (!selectedId) return

//     const controller = new AbortController()

//     const fetchDetails = async () => {
//       try {
//         setDetailLoading(true)
//         setDetailError('')
//         setApplication(null)

//         const result = await apiRequest(
//           `${API}/${selectedId}`,
//           {
//             signal: controller.signal,
//           },
//         )

//         if (controller.signal.aborted) return

//         setApplication(result.data)

//         setSelectedStatus(
//           result.data.status || 'pending',
//         )

//       } catch (err) {
//         if (!controller.signal.aborted) {
//           setDetailError(err.message)
//         }
//       } finally {
//         if (!controller.signal.aborted) {
//           setDetailLoading(false)
//         }
//       }
//     }

//     fetchDetails()

//     return () => controller.abort()

//   }, [selectedId])


//   const updateStatus = async () => {
//     if (
//       !application ||
//       !selectedStatus ||
//       saving ||
//       selectedStatus === application.status
//     ) {
//       return
//     }

//     try {
//       setSaving(true)
//       setDetailError('')
//       setSuccess('')

//       const result = await apiRequest(
//         `${API}/${selectedId}/status`,
//         {
//           method: 'PATCH',

//           body: JSON.stringify({
//             status: selectedStatus,
//           }),
//         },
//       )

//       setSuccess(result.message)

//       setSelectedId('')
//       setApplication(null)

//       setRefreshKey((value) => value + 1)

//     } catch (err) {
//       setDetailError(
//         err.message ||
//         'Unable to update application status',
//       )
//     } finally {
//       setSaving(false)
//     }
//   }



//   const handleSearch = (event) => {
//     event.preventDefault()

//     setSearch(searchText.trim())

//     setCurrentPage(1)
//   }

//   const viewDetails = (id) => {
//     setApplication(null)
//     setSelectedStatus('')
//     setDetailError('')
//     setDetailLoading(true)
//     setSelectedId(id)
//   }


//   const closeModal = () => {
//     if (saving) return

//     setSelectedId('')
//     setApplication(null)
//     setDetailError('')
//   }

//   const paginationPages = [
//     ...new Set([
//       1,
//       currentPage - 2,
//       currentPage - 1,
//       currentPage,
//       currentPage + 1,
//       currentPage + 2,
//       totalPages,
//     ]),
//   ]
//     .filter(
//       (page) => page >= 1 && page <= totalPages,
//     )
//     .sort((a, b) => a - b)

//   const workLink = getValidLink(application?.workLink)


//   return (
//     <CCard className="shadow-sm border-0 rounded-4">

//       <CCardHeader className="bg-dark text-white px-4 py-3">

//         <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">

//           <h5 className="mb-0 fw-bold">
//             Career Applications
//           </h5>

//           <div className="d-flex align-items-center gap-2">

//             <span className="small">
//               Total: {total}
//             </span>

//             <CButton
//               color="light"
//               size="sm"
//               disabled={loading}
//               onClick={() =>
//                 setRefreshKey((value) => value + 1)
//               }
//             >
//               Refresh
//             </CButton>

//           </div>

//         </div>

//       </CCardHeader>


//       <CCardBody>

//         <form
//           className="row g-2 mb-3"
//           onSubmit={handleSearch}
//         >

//           <div className="col-md-7">

//             <CFormInput
//               type="search"
//               placeholder="Search by application number, name, phone or district..."
//               value={searchText}
//               maxLength={100}
//               onChange={(e) =>
//                 setSearchText(e.target.value)
//               }
//             />

//           </div>

//           <div className="col-md-3">

//             <CFormSelect
//               value={statusFilter}
//               onChange={(e) => {
//                 setStatusFilter(e.target.value)
//                 setCurrentPage(1)
//               }}
//             >

//               <option value="">
//                 All Status
//               </option>

//               {statuses.map((status) => (
//                 <option
//                   key={status}
//                   value={status}
//                 >
//                   {status.charAt(0).toUpperCase() +
//                     status.slice(1)}
//                 </option>
//               ))}

//             </CFormSelect>

//           </div>

//           <div className="col-md-2">

//             <CButton
//               type="submit"
//               color="primary"
//               className="w-100"
//             >
//               Search
//             </CButton>

//           </div>

//         </form>


//         {/* ERROR MESSAGE */}

//         {error && (
//           <CAlert
//             color="danger"
//             dismissible
//             onClose={() => setError('')}
//           >
//             {error}
//           </CAlert>
//         )}


//         {/* SUCCESS MESSAGE */}

//         {success && (
//           <CAlert
//             color="success"
//             dismissible
//             onClose={() => setSuccess('')}
//           >
//             {success}
//           </CAlert>
//         )}


//         {/* LOADING */}

//         {loading ? (

//           <div className="text-center py-5">

//             <CSpinner color="primary" />

//             <div className="mt-2">
//               Loading applications...
//             </div>

//           </div>

//         ) : (

//           <>

//             <CTable
//               align="middle"
//               hover
//               responsive
//               bordered
//             >

//               <CTableHead color="light">

//                 <CTableRow>

//                   <CTableHeaderCell>#</CTableHeaderCell>

//                   <CTableHeaderCell>
//                     Application Number
//                   </CTableHeaderCell>

//                   <CTableHeaderCell>
//                     Name
//                   </CTableHeaderCell>

//                   <CTableHeaderCell>
//                     Phone
//                   </CTableHeaderCell>

//                   <CTableHeaderCell>
//                     State
//                   </CTableHeaderCell>
//                   <CTableHeaderCell>
//                     Email
//                   </CTableHeaderCell>

//                   <CTableHeaderCell>
//                     Qualification
//                   </CTableHeaderCell>

//                   <CTableHeaderCell>
//                     Status
//                   </CTableHeaderCell>

//                   <CTableHeaderCell>
//                     Applied Date
//                   </CTableHeaderCell>

//                   <CTableHeaderCell>
//                     Action
//                   </CTableHeaderCell>

//                 </CTableRow>

//               </CTableHead>


//               <CTableBody>

//                 {applications.length > 0 ? (

//                   applications.map((item, index) => (

//                     <CTableRow key={item._id}>

//                       <CTableDataCell>
//                         {(currentPage - 1) *
//                           itemsPerPage +
//                           index +
//                           1}
//                       </CTableDataCell>

//                       <CTableDataCell>
//                         <span
//                           className="fw-semibold text-primary"
//                           style={{
//                             display: 'inline-block',
//                             minWidth: '160px',
//                             maxWidth: '220px',
//                             overflowWrap: 'anywhere',
//                             fontSize: '13px',
//                           }}
//                         >
//                           {item.applicationNumber || item._id}
//                         </span>
//                       </CTableDataCell>

//                       <CTableDataCell className="fw-semibold">
//                         {item.name || '-'}
//                       </CTableDataCell>

//                       <CTableDataCell>
//                         {item.phone || '-'}
//                       </CTableDataCell>

//                       <CTableDataCell>
//                         {item.state || '-'}
//                       </CTableDataCell>
//                       <CTableDataCell>
//                         {item.email || '-'}
//                       </CTableDataCell>

//                       <CTableDataCell>
//                         {qualificationNames[item.highestQualification] ||
//                           item.highestQualification ||
//                           '-'}
//                       </CTableDataCell>


//                       <CTableDataCell>

//                         <span
//                           className={`badge text-capitalize bg-${statusColors[item.status] ||
//                             'secondary'
//                             } ${['pending', 'reviewing'].includes(
//                               item.status,
//                             )
//                               ? 'text-dark'
//                               : ''
//                             }`}
//                         >
//                           {item.status || 'Unknown'}
//                         </span>

//                       </CTableDataCell>

//                       <CTableDataCell className="text-nowrap">
//                         {formatDate(item.createdAt)}
//                       </CTableDataCell>

//                       <CTableDataCell>

//                         <CButton
//                           color="primary"
//                           size="sm"
//                           variant="outline"
//                           className="text-nowrap"
//                           onClick={() =>
//                             viewDetails(item._id)
//                           }
//                         >
//                           View Details
//                         </CButton>

//                       </CTableDataCell>

//                     </CTableRow>

//                   ))

//                 ) : (

//                   <CTableRow>

//                     <CTableDataCell
//                       colSpan={10}
//                       className="text-center py-4"
//                     >
//                       {error
//                         ? 'Unable to load applications'
//                         : 'No career applications found'}
//                     </CTableDataCell>

//                   </CTableRow>

//                 )}

//               </CTableBody>

//             </CTable>


//             {/* RECORD COUNT */}

//             {total > 0 && (
//               <div className="small text-muted">

//                 Showing{' '}
//                 {(currentPage - 1) * itemsPerPage + 1}

//                 {' - '}

//                 {Math.min(
//                   currentPage * itemsPerPage,
//                   total,
//                 )}

//                 {' of '}

//                 {total} applications

//               </div>
//             )}


//             {/* PAGINATION */}

//             {totalPages > 1 && (

//               <div className="d-flex justify-content-center mt-4">

//                 <CPagination
//                   className="flex-wrap"
//                   aria-label="Career applications pagination"
//                 >

//                   <CPaginationItem
//                     disabled={currentPage === 1}
//                     onClick={() =>
//                       setCurrentPage((page) =>
//                         Math.max(1, page - 1),
//                       )
//                     }
//                   >
//                     Previous
//                   </CPaginationItem>


//                   {paginationPages.map((page, index) => (

//                     <React.Fragment key={page}>

//                       {index > 0 &&
//                         page -
//                         paginationPages[index - 1] >
//                         1 && (

//                           <CPaginationItem disabled>
//                             ...
//                           </CPaginationItem>

//                         )}

//                       <CPaginationItem
//                         active={currentPage === page}
//                         onClick={() =>
//                           setCurrentPage(page)
//                         }
//                       >
//                         {page}
//                       </CPaginationItem>

//                     </React.Fragment>

//                   ))}


//                   <CPaginationItem
//                     disabled={currentPage === totalPages}
//                     onClick={() =>
//                       setCurrentPage((page) =>
//                         Math.min(totalPages, page + 1),
//                       )
//                     }
//                   >
//                     Next
//                   </CPaginationItem>

//                 </CPagination>

//               </div>

//             )}

//           </>

//         )}

//       </CCardBody>


//       <CModal
//         visible={Boolean(selectedId)}
//         size="lg"
//         backdrop={saving ? 'static' : true}
//         keyboard={!saving}
//         onClose={closeModal}
//       >

//         <CModalHeader closeButton={!saving}>

//           <CModalTitle className="fw-bold">
//             Career Application Details
//           </CModalTitle>

//         </CModalHeader>


//         <CModalBody>

//           {detailError && (

//             <CAlert color="danger">
//               {detailError}
//             </CAlert>

//           )}


//           {detailLoading ? (

//             <div className="text-center py-5">

//               <CSpinner color="primary" />

//             </div>

//           ) : application && (

//             <>

//               {/* Applicant Passport Size Photograph */}

//               <ApplicantPhoto
//                 key={application._id}
//                 application={application}
//               />

//               <div className="row g-3">

//                 {[
//                   [
//                     'Application Number',
//                     application.applicationNumber || application._id,
//                   ],

//                   [
//                     'Application ID',
//                     application._id,
//                   ],

//                   ['Full Name', application.name],

//                   [
//                     'Mobile / WhatsApp',
//                     application.phone,
//                   ],

//                   ['State', application.state],

//                   ['District', application.district],

//                   [
//                     'City / Tehsil / Block',
//                     application.area,
//                   ],

//                   [
//                     'Applied Position',
//                     positionNames[application.position] ||
//                     application.position,
//                   ],

//                   ['Medium', application.medium],

//                   [
//                     'Highest Qualification',
//                     qualificationNames[application.highestQualification] ||
//                     application.highestQualification ||
//                     '-',
//                   ],

//                   ['Experience', application.experience],

//                   [
//                     'Skills',
//                     Array.isArray(application.skills)
//                       ? application.skills.join(', ')
//                       : '-',
//                   ],

//                   [
//                     'Applied Date',
//                     formatDate(application.createdAt),
//                   ],

//                   [
//                     'Consent',
//                     application.consent
//                       ? 'Accepted'
//                       : 'Not Accepted',
//                   ],

//                   [
//                     'Consent Date',
//                     formatDate(application.consentAt),
//                   ],

//                 ].map(([label, value]) => (

//                   <div
//                     className="col-md-6"
//                     key={label}
//                   >

//                     <div className="small text-muted">
//                       {label}
//                     </div>

//                     <div
//                       className="fw-semibold"
//                       style={{
//                         overflowWrap: 'anywhere',
//                       }}
//                     >
//                       {value || '-'}
//                     </div>

//                   </div>

//                 ))}

//               </div>


//               <hr />


//               {/* NEWS SUGGESTION */}

//               <h6 className="fw-bold">
//                 News Suggestion
//               </h6>

//               <div
//                 className="border rounded p-3 mb-3"
//                 style={{
//                   whiteSpace: 'pre-wrap',
//                   overflowWrap: 'anywhere',
//                 }}
//               >
//                 {application.newsIdea || '-'}
//               </div>


//               {/* PREVIOUS WORK LINK */}

//               <h6 className="fw-bold">
//                 Previous Work Link
//               </h6>

//               {workLink ? (

//                 <a
//                   href={workLink}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   style={{
//                     overflowWrap: 'anywhere',
//                   }}
//                 >
//                   {workLink}
//                 </a>

//               ) : (

//                 <p>No link provided</p>

//               )}


//               <hr />


//               {/* UPDATE STATUS */}

//               <label
//                 htmlFor="application-status"
//                 className="fw-bold mb-2"
//               >
//                 Application Status
//               </label>

//               <CFormSelect
//                 id="application-status"
//                 value={selectedStatus}
//                 disabled={saving}
//                 onChange={(e) =>
//                   setSelectedStatus(e.target.value)
//                 }
//               >

//                 {statuses.map((status) => (

//                   <option
//                     key={status}
//                     value={status}
//                   >
//                     {status.charAt(0).toUpperCase() +
//                       status.slice(1)}
//                   </option>

//                 ))}

//               </CFormSelect>

//             </>

//           )}

//         </CModalBody>


//         <CModalFooter>

//           <CButton
//             color="secondary"
//             disabled={saving}
//             onClick={closeModal}
//           >
//             Close
//           </CButton>

//           <CButton
//             color="primary"
//             disabled={
//               saving ||
//               detailLoading ||
//               !application ||
//               selectedStatus === application?.status
//             }
//             onClick={updateStatus}
//           >

//             {saving
//               ? 'Updating...'
//               : 'Update Status'}

//           </CButton>

//         </CModalFooter>

//       </CModal>

//     </CCard>
//   )
// }

// export default CareerApplications


import React, { useEffect, useRef, useState } from 'react'

import {
  CCard,
  CCardBody,
  CCardHeader,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CButton,
  CPagination,
  CPaginationItem,
  CFormInput,
  CFormSelect,
  CFormTextarea,
  CSpinner,
  CAlert,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
} from '@coreui/react'

import setting from '../../../setting.json'
import secureLocalStorage from 'react-secure-storage'

const API = `${setting.api.replace(/\/+$/, '')}/api/careers/admin/applications`

const itemsPerPage = 10

const statuses = [
  'pending',
  'reviewing',
  'shortlisted',
  'selected',
  'rejected',
]

const statusColors = {
  pending: 'warning',
  reviewing: 'info',
  shortlisted: 'primary',
  selected: 'success',
  rejected: 'danger',
}

const positionNames = {
  'state-bureau-chief': 'State Bureau Chief',
  'division-incharge': 'Division Incharge',
  'district-bureau-chief': 'District Bureau Chief',
  'district-reporter': 'District Reporter',
  'tehsil-reporter': 'Tehsil Reporter',
  'block-reporter': 'Block Reporter',
  'rural-reporter': 'Rural Reporter',
  'video-reporter': 'Video Reporter',
  'freelance-writer': 'Freelance Writer',
  photojournalist: 'Photojournalist',
  stringer: 'Stringer',
  anchor: 'Anchor',
  cameraman: 'Cameraman',
}

const qualificationNames = {
  '10th': '10th (High School)',
  '12th': '12th (Intermediate)',
  diploma: 'ITI / Diploma',
  graduate: 'Graduation',
  postgraduate: 'Post Graduation',
  phd: 'Ph.D.',
  other: 'Other',
}


const formatDate = (value) => {
  if (!value) return '-'

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return '-'

  return date.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
}

const getAdminToken = () => {
  const storedLogin =
    secureLocalStorage.getItem('logininfo')

  const loginInfo =
    typeof storedLogin === 'string'
      ? JSON.parse(storedLogin)
      : storedLogin

  const token = loginInfo?.token

  if (!token) {
    throw new Error(
      'Please log in as administrator'
    )
  }

  return token
}

const apiRequest = async (url, options = {}) => {
  const token = getAdminToken()

  const response = await fetch(url, {
    ...options,

    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  })

  const result = await response
    .json()
    .catch(() => null)

  if (!response.ok || !result?.success) {
    throw new Error(
      result?.message ||
      `Request failed: ${response.status}`
    )
  }

  return result
}

const getValidLink = (value) => {
  if (!value) return ''

  try {
    const url = new URL(value)

    return ['http:', 'https:'].includes(url.protocol)
      ? url.href
      : ''
  } catch {
    return ''
  }
}


const ApplicantPhoto = ({ application }) => {
  const [photoUrl, setPhotoUrl] = useState('')
  const [photoLoading, setPhotoLoading] = useState(false)
  const [photoError, setPhotoError] = useState('')

  const applicationId = application?._id
  const hasPhoto = application?.hasPhoto

  useEffect(() => {
    setPhotoUrl('')
    setPhotoError('')
    setPhotoLoading(false)

    if (!applicationId || !hasPhoto) return

    const controller = new AbortController()

    let objectUrl = ''

    const fetchPhoto = async () => {
      try {
        setPhotoLoading(true)

        const token = getAdminToken()

        const response = await fetch(
          `${API}/${applicationId}/photo`,
          {
            method: 'GET',

            cache: 'no-store',

            signal: controller.signal,

            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        if (!response.ok) {
          throw new Error(
            'Unable to load applicant photograph'
          )
        }

        const blob = await response.blob()

        if (controller.signal.aborted) return

        objectUrl = URL.createObjectURL(blob)

        setPhotoUrl(objectUrl)

      } catch (error) {
        if (!controller.signal.aborted) {
          setPhotoError(error.message)
        }

      } finally {
        if (!controller.signal.aborted) {
          setPhotoLoading(false)
        }
      }
    }

    fetchPhoto()

    return () => {
      controller.abort()

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl)
      }
    }

  }, [applicationId, hasPhoto])

  return (
    <div className="text-center mb-4">

      <div
        className="border rounded bg-light d-flex justify-content-center align-items-center mx-auto overflow-hidden"
        style={{
          width: '140px',
          height: '180px',
        }}
      >

        {photoLoading ? (

          <CSpinner
            color="primary"
            size="sm"
          />

        ) : photoUrl ? (

          <img
            src={photoUrl}
            alt="Applicant passport photograph"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
            }}
          />

        ) : (

          <div className="text-muted small px-2">
            {photoError || 'No photograph available'}
          </div>

        )}

      </div>

      <div className="fw-semibold mt-2">
        Applicant Photograph
      </div>

    </div>
  )
}


const CareerApplications = () => {
  const [applications, setApplications] = useState([])

  const [searchText, setSearchText] = useState('')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)

  const [loading, setLoading] = useState(true)
  const [exporting, setExporting] = useState(false)
  const exportLock = useRef(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [refreshKey, setRefreshKey] = useState(0)

  // Details modal states
  const [selectedId, setSelectedId] = useState('')
  const [application, setApplication] = useState(null)
  const [selectedStatus, setSelectedStatus] = useState('')
  const [statusNote, setStatusNote] = useState('')
  const [detailLoading, setDetailLoading] = useState(false)
  const [detailError, setDetailError] = useState('')
  const [saving, setSaving] = useState(false)

  const hasStatusChanges = Boolean(
    application &&
    (
      selectedStatus !== application.status ||
      statusNote.trim() !==
      (application.statusNote || '').trim()
    )
  )

  useEffect(() => {
    const controller = new AbortController()

    const fetchApplications = async () => {
      try {
        setLoading(true)
        setError('')

        const params = new URLSearchParams({
          page: String(currentPage),
          limit: String(itemsPerPage),
          search,
          status: statusFilter,
        })

        const result = await apiRequest(
          `${API}?${params.toString()}`,
          {
            signal: controller.signal,
          },
        )

        if (controller.signal.aborted) return

        setApplications(result.data || [])

        setTotal(result.pagination?.total || 0)

        setTotalPages(
          result.pagination?.totalPages || 1,
        )

        if (
          result.pagination?.page &&
          result.pagination.page !== currentPage
        ) {
          setCurrentPage(result.pagination.page)
        }

      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err.message ||
            'Unable to load career applications',
          )

          setApplications([])
          setTotal(0)
          setTotalPages(1)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchApplications()

    return () => controller.abort()

  }, [currentPage, search, statusFilter, refreshKey])


  useEffect(() => {
    if (!selectedId) return

    const controller = new AbortController()

    const fetchDetails = async () => {
      try {
        setDetailLoading(true)
        setDetailError('')
        setApplication(null)

        const result = await apiRequest(
          `${API}/${selectedId}`,
          {
            signal: controller.signal,
          },
        )

        if (controller.signal.aborted) return

        setApplication(result.data)

        setSelectedStatus(
          result.data.status || 'pending',
        )
        setStatusNote(result.data.statusNote || '')

      } catch (err) {
        if (!controller.signal.aborted) {
          setDetailError(err.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setDetailLoading(false)
        }
      }
    }

    fetchDetails()

    return () => controller.abort()

  }, [selectedId])


  const updateStatus = async () => {
    if (
      !application ||
      !selectedStatus ||
      saving ||
      !hasStatusChanges
    ) {
      return
    }

    const cleanNote = statusNote.trim()

    // Validate note length
    if (cleanNote.length > 1000) {
      setDetailError(
        'Note cannot exceed 1000 characters'
      )
      return
    }

    try {
      setSaving(true)
      setDetailError('')
      setSuccess('')

      const result = await apiRequest(
        `${API}/${selectedId}/status`,
        {
          method: 'PATCH',

          body: JSON.stringify({
            status: selectedStatus,

            statusNote: cleanNote,
          }),
        },
      )

      setSuccess(
        result.message ||
        'Application status and note updated successfully'
      )

      setSelectedId('')
      setApplication(null)
      setSelectedStatus('')
      setStatusNote('')

      setRefreshKey((value) => value + 1)

    } catch (err) {
      setDetailError(
        err.message ||
        'Unable to update application status'
      )

    } finally {
      setSaving(false)
    }
  }



  // Download every application, independently of the current page or filters.
  const exportToExcel = async () => {
    if (exportLock.current) return

    exportLock.current = true
    setExporting(true)
    setError('')
    setSuccess('')

    let downloadUrl = ''

    try {
      const token = getAdminToken()

      const response = await fetch(`${API}/export`, {
        method: 'GET',
        cache: 'no-store',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        const result = await response.json().catch(() => null)

        throw new Error(
          result?.message || `Unable to export applications (${response.status})`,
        )
      }

      const contentType = response.headers.get('content-type') || ''

      if (!contentType.includes(
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      )) {
        throw new Error('The server did not return an Excel file')
      }

      const blob = await response.blob()

      downloadUrl = URL.createObjectURL(blob)

      const date = new Date().toISOString().slice(0, 10)
      const link = document.createElement('a')
      link.href = downloadUrl
      link.download = `Bharat19Express-Career-Applications-${date}.xlsx`

      document.body.appendChild(link)
      try {
        link.click()
      } finally {
        link.remove()
      }

      setSuccess('Excel download started successfully')
    } catch (err) {
      setError(err.message || 'Failed to export applications')
    } finally {
      if (downloadUrl) {
        const url = downloadUrl
        setTimeout(() => URL.revokeObjectURL(url), 1000)
      }

      exportLock.current = false
      setExporting(false)
    }
  }

  const handleSearch = (event) => {
    event.preventDefault()

    setSearch(searchText.trim())

    setCurrentPage(1)
  }

  const viewDetails = (id) => {
    setApplication(null)
    setSelectedStatus('')
    setStatusNote('')
    setDetailError('')
    setDetailLoading(true)
    setSelectedId(id)
  }


  const closeModal = () => {
    if (saving) return

    setSelectedId('')
    setApplication(null)
    setSelectedStatus('')
    setStatusNote('')
    setDetailError('')
  }

  const paginationPages = [
    ...new Set([
      1,
      currentPage - 2,
      currentPage - 1,
      currentPage,
      currentPage + 1,
      currentPage + 2,
      totalPages,
    ]),
  ]
    .filter(
      (page) => page >= 1 && page <= totalPages,
    )
    .sort((a, b) => a - b)

  const workLink = getValidLink(application?.workLink)


  return (
    <CCard className="shadow-sm border-0 rounded-4">

      <CCardHeader className="bg-dark text-white px-4 py-3">

        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">

          <h5 className="mb-0 fw-bold">
            Career Applications
          </h5>

          <div className="d-flex flex-wrap align-items-center gap-2">

            <span className="small">
              Total: {total}
            </span>

            <CButton
              color="success"
              size="sm"
              disabled={exporting}
              onClick={exportToExcel}
            >
              {exporting ? (
                <>
                  <CSpinner size="sm" className="me-2" />
                  Exporting...
                </>
              ) : (
                'Export All to Excel'
              )}
            </CButton>

            <CButton
              color="light"
              size="sm"
              disabled={loading}
              onClick={() =>
                setRefreshKey((value) => value + 1)
              }
            >
              Refresh
            </CButton>

          </div>

        </div>

      </CCardHeader>


      <CCardBody>

        <form
          className="row g-2 mb-3"
          onSubmit={handleSearch}
        >

          <div className="col-md-7">

            <CFormInput
              type="search"
              placeholder="Search by application number, name, phone or district..."
              value={searchText}
              maxLength={100}
              onChange={(e) =>
                setSearchText(e.target.value)
              }
            />

          </div>

          <div className="col-md-3">

            <CFormSelect
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value)
                setCurrentPage(1)
              }}
            >

              <option value="">
                All Status
              </option>

              {statuses.map((status) => (
                <option
                  key={status}
                  value={status}
                >
                  {status.charAt(0).toUpperCase() +
                    status.slice(1)}
                </option>
              ))}

            </CFormSelect>

          </div>

          <div className="col-md-2">

            <CButton
              type="submit"
              color="primary"
              className="w-100"
            >
              Search
            </CButton>

          </div>

        </form>


        {/* ERROR MESSAGE */}

        {error && (
          <CAlert
            color="danger"
            dismissible
            onClose={() => setError('')}
          >
            {error}
          </CAlert>
        )}


        {/* SUCCESS MESSAGE */}

        {success && (
          <CAlert
            color="success"
            dismissible
            onClose={() => setSuccess('')}
          >
            {success}
          </CAlert>
        )}


        {/* LOADING */}

        {loading ? (

          <div className="text-center py-5">

            <CSpinner color="primary" />

            <div className="mt-2">
              Loading applications...
            </div>

          </div>

        ) : (

          <>

            <CTable
              align="middle"
              hover
              responsive
              bordered
            >

              <CTableHead color="light">

                <CTableRow>

                  <CTableHeaderCell>#</CTableHeaderCell>

                  <CTableHeaderCell>
                    Application Number
                  </CTableHeaderCell>

                  <CTableHeaderCell>
                    Name
                  </CTableHeaderCell>

                  <CTableHeaderCell>
                    Phone
                  </CTableHeaderCell>

                  <CTableHeaderCell>
                    State
                  </CTableHeaderCell>
                  <CTableHeaderCell>
                    Email
                  </CTableHeaderCell>

                  <CTableHeaderCell>
                    Qualification
                  </CTableHeaderCell>

                  <CTableHeaderCell>
                    Status
                  </CTableHeaderCell>

                  <CTableHeaderCell>
                    Applied Date
                  </CTableHeaderCell>

                  <CTableHeaderCell>
                    Action
                  </CTableHeaderCell>

                </CTableRow>

              </CTableHead>


              <CTableBody>

                {applications.length > 0 ? (

                  applications.map((item, index) => (

                    <CTableRow key={item._id}>

                      <CTableDataCell>
                        {(currentPage - 1) *
                          itemsPerPage +
                          index +
                          1}
                      </CTableDataCell>

                      <CTableDataCell>
                        <span
                          className="fw-semibold text-primary"
                          style={{
                            display: 'inline-block',
                            minWidth: '160px',
                            maxWidth: '220px',
                            overflowWrap: 'anywhere',
                            fontSize: '13px',
                          }}
                        >
                          {item.applicationNumber || item._id}
                        </span>
                      </CTableDataCell>

                      <CTableDataCell className="fw-semibold">
                        {item.name || '-'}
                      </CTableDataCell>

                      <CTableDataCell>
                        {item.phone || '-'}
                      </CTableDataCell>

                      <CTableDataCell>
                        {item.state || '-'}
                      </CTableDataCell>
                      <CTableDataCell>
                        {item.email || '-'}
                      </CTableDataCell>

                      <CTableDataCell>
                        {qualificationNames[item.highestQualification] ||
                          item.highestQualification ||
                          '-'}
                      </CTableDataCell>


                      <CTableDataCell>

                        <span
                          className={`badge text-capitalize bg-${statusColors[item.status] ||
                            'secondary'
                            } ${['pending', 'reviewing'].includes(
                              item.status,
                            )
                              ? 'text-dark'
                              : ''
                            }`}
                        >
                          {item.status || 'Unknown'}
                        </span>

                      </CTableDataCell>

                      <CTableDataCell className="text-nowrap">
                        {formatDate(item.createdAt)}
                      </CTableDataCell>

                      <CTableDataCell>

                        <CButton
                          color="primary"
                          size="sm"
                          variant="outline"
                          className="text-nowrap"
                          onClick={() =>
                            viewDetails(item._id)
                          }
                        >
                          View Details
                        </CButton>

                      </CTableDataCell>

                    </CTableRow>

                  ))

                ) : (

                  <CTableRow>

                    <CTableDataCell
                      colSpan={10}
                      className="text-center py-4"
                    >
                      {error
                        ? 'Unable to load applications'
                        : 'No career applications found'}
                    </CTableDataCell>

                  </CTableRow>

                )}

              </CTableBody>

            </CTable>


            {/* RECORD COUNT */}

            {total > 0 && (
              <div className="small text-muted">

                Showing{' '}
                {(currentPage - 1) * itemsPerPage + 1}

                {' - '}

                {Math.min(
                  currentPage * itemsPerPage,
                  total,
                )}

                {' of '}

                {total} applications

              </div>
            )}


            {/* PAGINATION */}

            {totalPages > 1 && (

              <div className="d-flex justify-content-center mt-4">

                <CPagination
                  className="flex-wrap"
                  aria-label="Career applications pagination"
                >

                  <CPaginationItem
                    disabled={currentPage === 1}
                    onClick={() =>
                      setCurrentPage((page) =>
                        Math.max(1, page - 1),
                      )
                    }
                  >
                    Previous
                  </CPaginationItem>


                  {paginationPages.map((page, index) => (

                    <React.Fragment key={page}>

                      {index > 0 &&
                        page -
                        paginationPages[index - 1] >
                        1 && (

                          <CPaginationItem disabled>
                            ...
                          </CPaginationItem>

                        )}

                      <CPaginationItem
                        active={currentPage === page}
                        onClick={() =>
                          setCurrentPage(page)
                        }
                      >
                        {page}
                      </CPaginationItem>

                    </React.Fragment>

                  ))}


                  <CPaginationItem
                    disabled={currentPage === totalPages}
                    onClick={() =>
                      setCurrentPage((page) =>
                        Math.min(totalPages, page + 1),
                      )
                    }
                  >
                    Next
                  </CPaginationItem>

                </CPagination>

              </div>

            )}

          </>

        )}

      </CCardBody>


      <CModal
        visible={Boolean(selectedId)}
        size="lg"
        backdrop={saving ? 'static' : true}
        keyboard={!saving}
        onClose={closeModal}
      >

        <CModalHeader closeButton={!saving}>

          <CModalTitle className="fw-bold">
            Career Application Details
          </CModalTitle>

        </CModalHeader>


        <CModalBody>

          {detailError && (

            <CAlert color="danger">
              {detailError}
            </CAlert>

          )}


          {detailLoading ? (

            <div className="text-center py-5">

              <CSpinner color="primary" />

            </div>

          ) : application && (

            <>

              {/* Applicant Passport Size Photograph */}

              <ApplicantPhoto
                key={application._id}
                application={application}
              />

              <div className="row g-3">

                {[
                  [
                    'Application Number',
                    application.applicationNumber || application._id,
                  ],

                  [
                    'Application ID',
                    application._id,
                  ],

                  ['Full Name', application.name],

                  [
                    'Mobile / WhatsApp',
                    application.phone,
                  ],

                  ['State', application.state],

                  ['District', application.district],

                  [
                    'City / Tehsil / Block',
                    application.area,
                  ],

                  [
                    'Applied Position',
                    positionNames[application.position] ||
                    application.position,
                  ],

                  ['Medium', application.medium],

                  [
                    'Highest Qualification',
                    qualificationNames[application.highestQualification] ||
                    application.highestQualification ||
                    '-',
                  ],

                  ['Experience', application.experience],

                  [
                    'Skills',
                    Array.isArray(application.skills)
                      ? application.skills.join(', ')
                      : '-',
                  ],

                  [
                    'Applied Date',
                    formatDate(application.createdAt),
                  ],

                  [
                    'Consent',
                    application.consent
                      ? 'Accepted'
                      : 'Not Accepted',
                  ],

                  [
                    'Consent Date',
                    formatDate(application.consentAt),
                  ],

                ].map(([label, value]) => (

                  <div
                    className="col-md-6"
                    key={label}
                  >

                    <div className="small text-muted">
                      {label}
                    </div>

                    <div
                      className="fw-semibold"
                      style={{
                        overflowWrap: 'anywhere',
                      }}
                    >
                      {value || '-'}
                    </div>

                  </div>

                ))}

              </div>


              <hr />


              {/* NEWS SUGGESTION */}

              <h6 className="fw-bold">
                News Suggestion
              </h6>

              <div
                className="border rounded p-3 mb-3"
                style={{
                  whiteSpace: 'pre-wrap',
                  overflowWrap: 'anywhere',
                }}
              >
                {application.newsIdea || '-'}
              </div>


              {/* PREVIOUS WORK LINK */}

              <h6 className="fw-bold">
                Previous Work Link
              </h6>

              {workLink ? (

                <a
                  href={workLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    overflowWrap: 'anywhere',
                  }}
                >
                  {workLink}
                </a>

              ) : (

                <p>No link provided</p>

              )}


              <hr />


              {/* UPDATE STATUS */}

              <label
                htmlFor="application-status"
                className="fw-bold mb-2"
              >
                Application Status
              </label>

              <CFormSelect
                id="application-status"
                value={selectedStatus}
                disabled={saving}
                onChange={(e) => {
                  const nextStatus = e.target.value

                  setSelectedStatus(nextStatus)

                  // Prevent accidentally sending the old status note
                  setStatusNote(
                    nextStatus === application?.status
                      ? application.statusNote || ''
                      : ''
                  )
                }}
              >

                {statuses.map((status) => (

                  <option
                    key={status}
                    value={status}
                  >
                    {status.charAt(0).toUpperCase() +
                      status.slice(1)}
                  </option>

                ))}

              </CFormSelect>


              {/* NOTE FOR APPLICANT */}

              <div className="mt-3">

                <label
                  htmlFor="application-status-note"
                  className="fw-bold mb-2"
                >
                  Note for Applicant
                </label>

                <CFormTextarea
                  id="application-status-note"
                  rows={5}
                  maxLength={1000}
                  value={statusNote}
                  disabled={saving}
                  placeholder="Write a message for the applicant..."
                  onChange={(e) =>
                    setStatusNote(e.target.value)
                  }
                />

                <div className="d-flex justify-content-between gap-2 mt-2">

                  <small className="text-muted">

                    This message will be visible to the applicant
                    when checking their application status.

                  </small>

                  <small className="text-muted text-nowrap">

                    {statusNote.length}/1000

                  </small>

                </div>

              </div>

            </>

          )}

        </CModalBody>


        <CModalFooter>

          <CButton
            color="secondary"
            disabled={saving}
            onClick={closeModal}
          >
            Close
          </CButton>

          <CButton
            color="primary"
            disabled={
              saving ||
              detailLoading ||
              !application ||
              !selectedStatus ||
              !hasStatusChanges
            }
            onClick={updateStatus}
          >

            {saving
              ? 'Updating...'
              : 'Update Status & Note'}

          </CButton>

        </CModalFooter>

      </CModal>

    </CCard>
  )
}

export default CareerApplications
