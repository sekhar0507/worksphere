import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { HiOutlineArrowLeft } from 'react-icons/hi';
import taskService from '../services/taskService';
import Loader from '../components/Loader';
import TaskForm from '../components/TaskForm';
import { VALIDATION } from '../utils/constants';

const EditTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ title: '', description: '', status: 'Pending' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    const loadTask = async () => {
      try {
        const data = await taskService.getTaskById(id);
        setFormData({
          title: data.task.title,
          description: data.task.description,
          status: data.task.status,
        });
      } catch {
        setApiError('Failed to load task. It may have been deleted.');
      } finally {
        setLoading(false);
      }
    };
    loadTask();
  }, [id]);

  const validate = () => {
    const newErrors = {};
    if (!formData.title) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length < VALIDATION.TITLE_MIN) {
      newErrors.title = `Title must be at least ${VALIDATION.TITLE_MIN} characters`;
    } else if (formData.title.length > VALIDATION.TITLE_MAX) {
      newErrors.title = `Title cannot exceed ${VALIDATION.TITLE_MAX} characters`;
    }

    if (!formData.description) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length < VALIDATION.DESCRIPTION_MIN) {
      newErrors.description = `Description must be at least ${VALIDATION.DESCRIPTION_MIN} characters`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    if (!validate()) return;

    setSaving(true);
    try {
      await taskService.updateTask(id, formData);
      navigate('/dashboard');
    } catch (err) {
      setApiError(err.response?.data?.message || 'Failed to update task');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  if (loading) return <Loader text="Loading task..." />;

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate('/dashboard')}
          className="p-2 rounded-lg text-surface-500 hover:text-surface-700 hover:bg-surface-100 dark:hover:text-surface-300 dark:hover:bg-surface-800 focus:outline-none focus:ring-2 focus:ring-surface-400 transition-colors"
          aria-label="Back to dashboard"
        >
          <HiOutlineArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Edit Task</h1>
          <p className="text-sm text-surface-500 dark:text-surface-400 mt-0.5">Update task details</p>
        </div>
      </div>

      {/* Form Card */}
      <div className="bg-white dark:bg-surface-800/80 rounded-2xl border border-surface-200 dark:border-surface-700/50 shadow-lg shadow-surface-200/50 dark:shadow-surface-900/50 p-6 md:p-8">
        <TaskForm
          formData={formData}
          errors={errors}
          apiError={apiError}
          loading={saving}
          submitLabel="Save Changes"
          loadingLabel="Saving..."
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancel={() => navigate('/dashboard')}
        />
      </div>
    </div>
  );
};

export default EditTask;
