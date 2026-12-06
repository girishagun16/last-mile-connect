import { db, nowTimestamp } from '../utils/firebase';

export type NotificationType =
  | 'NEW_DELIVERY_REQUEST'
  | 'REQUEST_ACCEPTED'
  | 'REQUEST_REJECTED'
  | 'PICKUP_PENDING'
  | 'PACKAGE_PICKED_UP'
  | 'DELIVERY_IN_TRANSIT'
  | 'DELIVERY_COMPLETED'
  | 'DELIVERY_CANCELLED';

export interface NotificationPayload {
  recipientId: string;
  type: NotificationType;
  title: string;
  message: string;
  deliveryRequestId: string;
  metadata?: Record<string, any>;
}

export class NotificationService {
  /**
   * Dispatches an in-app and Firestore push notification record
   */
  public static async send(payload: NotificationPayload): Promise<string> {
    try {
      const docRef = await db.collection('notifications').add({
        recipientId: payload.recipientId,
        type: payload.type,
        title: payload.title,
        message: payload.message,
        deliveryRequestId: payload.deliveryRequestId,
        metadata: payload.metadata || {},
        read: false,
        createdAt: nowTimestamp()
      });

      return docRef.id;
    } catch (error) {
      console.error('Failed to create notification document:', error);
      throw error;
    }
  }

  /**
   * Helper to trigger status-specific lifecycle notifications for both customer & transporter
   */
  public static async notifyStatusTransition(
    deliveryRequestId: string,
    status: string,
    customerId: string,
    transporterId?: string,
    packageTitle: string = 'Package'
  ): Promise<void> {
    switch (status) {
      case 'ACCEPTED':
        await this.send({
          recipientId: customerId,
          type: 'REQUEST_ACCEPTED',
          title: 'Delivery Request Accepted',
          message: `A transporter has accepted your delivery request for "${packageTitle}". Pickup coordination is underway.`,
          deliveryRequestId
        });
        break;

      case 'PICKUP_PENDING':
        await this.send({
          recipientId: customerId,
          type: 'PICKUP_PENDING',
          title: 'Transporter Approaching Pickup',
          message: `The assigned vehicle is arriving at your pickup location for "${packageTitle}".`,
          deliveryRequestId
        });
        break;

      case 'PICKED_UP':
        await this.send({
          recipientId: customerId,
          type: 'PACKAGE_PICKED_UP',
          title: 'Package Picked Up',
          message: `"${packageTitle}" has been safely verified and loaded by the transporter partner.`,
          deliveryRequestId
        });
        break;

      case 'IN_TRANSIT':
        await this.send({
          recipientId: customerId,
          type: 'DELIVERY_IN_TRANSIT',
          title: 'Delivery In Transit',
          message: `"${packageTitle}" is on the route to destination. Live tracking is active.`,
          deliveryRequestId
        });
        break;

      case 'DELIVERED':
        await this.send({
          recipientId: customerId,
          type: 'DELIVERY_COMPLETED',
          title: 'Package Delivered Successfully',
          message: `"${packageTitle}" has reached its final destination! Please share your rating & review.`,
          deliveryRequestId
        });
        if (transporterId) {
          await this.send({
            recipientId: transporterId,
            type: 'DELIVERY_COMPLETED',
            title: 'Trip Completed',
            message: `Delivery for "${packageTitle}" marked as delivered. Payout recorded.`,
            deliveryRequestId
          });
        }
        break;

      case 'CANCELLED':
        if (transporterId) {
          await this.send({
            recipientId: transporterId,
            type: 'DELIVERY_CANCELLED',
            title: 'Delivery Cancelled',
            message: `The delivery request for "${packageTitle}" was cancelled by the customer.`,
            deliveryRequestId
          });
        }
        break;

      case 'REJECTED':
        await this.send({
          recipientId: customerId,
          type: 'REQUEST_REJECTED',
          title: 'Request Declined',
          message: `The requested transporter is unavailable for "${packageTitle}". We are searching for alternative partners.`,
          deliveryRequestId
        });
        break;
    }
  }
}
