import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, MessageCircle, User, Calendar } from 'lucide-react';
import { apiService } from '@/services/api';

interface Comment {
  id: number;
  content: string;
  rating: number;
  createdAt: string;
  user: {
    firstName: string;
    lastName: string;
  };
}

interface CommentSectionProps {
  productId: string;
  productName: string;
}

const CommentSection: React.FC<CommentSectionProps> = ({ productId, productName }) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(0);
  const [showCommentForm, setShowCommentForm] = useState(false);

  // Fetch approved comments for this product
  useEffect(() => {
    const fetchComments = async () => {
      try {
        setLoading(true);
        console.log('Fetching comments for product ID:', productId);
        const data = await apiService.getProductComments(parseInt(productId));
        console.log('Received comments data:', data);
        setComments(data);
      } catch (error) {
        console.error('Error fetching comments:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchComments();
  }, [productId]);

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      alert(t('commentSection.loginRequired'));
      return;
    }

    if (!newComment.trim()) {
      alert(t('commentSection.contentRequired'));
      return;
    }

    if (newRating === 0) {
      alert(t('commentSection.ratingRequired'));
      return;
    }

    try {
      setSubmitting(true);
      console.log('Submitting comment:', {
        userId: user.id,
        productId: parseInt(productId),
        content: newComment.trim(),
        rating: newRating,
      });
      
      const result = await apiService.createComment({
        userId: user.id,
        productId: parseInt(productId),
        content: newComment.trim(),
        rating: newRating,
      });
      
      console.log('Comment submission result:', result);
      setNewComment('');
      setNewRating(0);
      setShowCommentForm(false);
      alert(t('commentSection.submitSuccess'));
      // Optionally refresh comments
      window.location.reload();
    } catch (error) {
      console.error('Error submitting comment:', error);
      alert(t('commentSection.submitError'));
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (rating: number, interactive: boolean = false) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => interactive && setNewRating(star)}
            className={`${
              interactive ? 'cursor-pointer' : 'cursor-default'
            } transition-colors`}
            disabled={!interactive}
          >
            <Star
              className={`w-4 h-4 ${
                star <= rating
                  ? 'text-yellow-400 fill-current'
                  : 'text-gray-300'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="w-full mt-8 pt-8 border-t border-gray-200">
      <div className="flex items-center gap-2 mb-6">
        <MessageCircle className="w-6 h-6 text-horizop-navy" />
        <h3 className="text-2xl font-bold text-horizop-navy">
          {t('commentSection.title')}
        </h3>
        <Badge variant="secondary" className="ml-2">
          {comments.length} {t('commentSection.comments')}
        </Badge>
      </div>

      {/* Comment Form */}
      {user && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">
              {t('commentSection.writeReview')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!showCommentForm ? (
              <Button
                onClick={() => setShowCommentForm(true)}
                className="w-full"
                variant="outline"
              >
                {t('commentSection.addComment')}
              </Button>
            ) : (
              <form onSubmit={handleSubmitComment} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('commentSection.rating')} *
                  </label>
                  {renderStars(newRating, true)}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('commentSection.comment')} *
                  </label>
                  <Textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder={t('commentSection.commentPlaceholder')}
                    rows={4}
                    className="w-full"
                    required
                  />
                </div>

                <div className="flex gap-2">
                  <Button
                    type="submit"
                    disabled={submitting || !newComment.trim() || newRating === 0}
                    className="flex-1"
                  >
                    {submitting ? t('commentSection.submitting') : t('commentSection.submit')}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setShowCommentForm(false);
                      setNewComment('');
                      setNewRating(0);
                    }}
                  >
                    {t('commentSection.cancel')}
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      )}

      {/* Comments List */}
      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-horizop-gold mx-auto"></div>
            <p className="mt-2 text-gray-600">{t('commentSection.loading')}</p>
          </div>
        ) : comments.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <MessageCircle className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p className="text-lg">{t('commentSection.noComments')}</p>
            <p className="text-sm">{t('commentSection.beFirst')}</p>
          </div>
        ) : (
          comments.map((comment) => (
            <Card key={comment.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-horizop-gold/20 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-horizop-navy" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {comment.user.firstName} {comment.user.lastName}
                      </p>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar className="w-4 h-4" />
                        {formatDate(comment.createdAt)}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {renderStars(comment.rating)}
                  </div>
                </div>
                
                <p className="text-gray-700 leading-relaxed">
                  {comment.content}
                </p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default CommentSection;
